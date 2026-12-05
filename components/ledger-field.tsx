"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

import { gsap, prefersReducedMotion } from "@/lib/gsap"

type Props = {
  /** 0 → 1 as the hero scrolls away. Read every frame, never re-renders. */
  progress: React.RefObject<number>
  /** Called each time a cell "commits". */
  onCommit?: () => void
  className?: string
}

const COLS = 56
const ROWS = 30
const CELL = 0.82

function readTheme() {
  const css = getComputedStyle(document.documentElement)
  const v = (name: string) => css.getPropertyValue(name).trim()
  return {
    background: new THREE.Color(v("--background")),
    cell: new THREE.Color(v("--accent")),
    edge: new THREE.Color(v("--border")),
    hot: new THREE.Color(v("--primary")),
    dark: document.documentElement.classList.contains("dark"),
  }
}

/**
 * A field of database "rows". The surface breathes, bends away from the cursor,
 * and individual cells flare up in the primary colour when a transaction commits.
 */
export function LedgerField({ progress, onCommit, className }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const commitRef = useRef(onCommit)

  useEffect(() => {
    commitRef.current = onCommit
  }, [onCommit])

  useEffect(() => {
    const el = host.current
    if (!el) return

    const reduced = prefersReducedMotion()
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200)

    let theme = readTheme()
    scene.fog = new THREE.Fog(theme.background, 26, 62)

    const hemi = new THREE.HemisphereLight(0xffffff, 0x6b6151, 1.6)
    const sun = new THREE.DirectionalLight(0xffffff, 1.4)
    sun.position.set(-12, 20, 8)
    scene.add(hemi, sun)

    const geometry = new THREE.BoxGeometry(CELL, 1, CELL)
    geometry.translate(0, 0.5, 0)
    const material = new THREE.MeshLambertMaterial()
    const count = COLS * ROWS
    const mesh = new THREE.InstancedMesh(geometry, material, count)
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    scene.add(mesh)

    const pos = new Float32Array(count * 2)
    const heat = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 2] = (i % COLS) - COLS / 2 + 0.5
      pos[i * 2 + 1] = Math.floor(i / COLS) - ROWS / 2 + 0.5
      mesh.setColorAt(i, theme.cell)
    }

    const applyTheme = () => {
      theme = readTheme()
      ;(scene.fog as THREE.Fog).color.copy(theme.background)
      hemi.intensity = theme.dark ? 0.9 : 1.6
      sun.intensity = theme.dark ? 1.1 : 1.4
    }
    applyTheme()
    const themeObserver = new MutationObserver(applyTheme)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    // Pointer, projected onto the floor plane.
    const ndc = new THREE.Vector2(10, 10)
    const target = new THREE.Vector3(999, 0, 999)
    const pointer = new THREE.Vector3(999, 0, 999)
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
    const ray = new THREE.Raycaster()
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      ndc.set(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1
      )
      ray.setFromCamera(ndc, camera)
      ray.ray.intersectPlane(plane, target)
    }
    const onLeave = () => target.set(999, 0, 999)
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)

    const resize = () => {
      const { width, height } = el.getBoundingClientRect()
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      // Pull back on narrow screens so the field still reads as a field.
      camera.userData.dist = width < 700 ? 1.45 : 1
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    let visible = true
    const io = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting)
    )
    io.observe(el)

    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const s = new THREE.Vector3()
    const p = new THREE.Vector3()
    const c = new THREE.Color()
    let t = 0

    const frame = (_time: number, delta: number) => {
      if (!visible) return
      const dt = reduced ? 0 : Math.min(delta / 1000, 0.05)
      t += dt
      const prog = progress.current ?? 0
      const flat = 1 - Math.min(prog * 1.4, 1)

      // Camera slides from a low three-quarter view to almost top-down as you scroll.
      const dist = camera.userData.dist ?? 1
      camera.position.set(
        -6 * flat * dist,
        (13 + prog * 16) * dist,
        (24 - prog * 12) * dist
      )
      camera.lookAt(2, 0, prog * 4)

      pointer.lerp(target, 0.08)

      if (!reduced && Math.random() < 0.35) {
        const i = (Math.random() * count) | 0
        if (heat[i] < 0.1) {
          heat[i] = 1
          commitRef.current?.()
        }
      }

      for (let i = 0; i < count; i++) {
        const x = pos[i * 2]
        const z = pos[i * 2 + 1]
        const dx = x - pointer.x
        const dz = z - pointer.z
        const d2 = dx * dx + dz * dz

        const wave =
          Math.sin(x * 0.28 + t * 0.7) * 0.5 +
          Math.cos(z * 0.33 - t * 0.55) * 0.5 +
          Math.sin((x + z) * 0.12 + t * 0.4) * 0.6
        const lift = Math.exp(-d2 * 0.045) * 3.2
        heat[i] *= reduced ? 1 : 0.975

        const h =
          0.12 + (0.9 + wave * 0.6) * flat + lift * flat + heat[i] * 1.6 * flat
        s.set(1, Math.max(h, 0.04), 1)
        p.set(x, 0, z)
        m.compose(p, q, s)
        mesh.setMatrixAt(i, m)

        const glow = Math.min(heat[i] + lift * 0.12, 1)
        c.copy(theme.cell)
          .lerp(theme.edge, Math.min(lift * 0.3, 0.6))
          .lerp(theme.hot, glow)
        mesh.setColorAt(i, c)
      }
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true

      renderer.render(scene, camera)
    }

    gsap.ticker.add(frame)
    frame(0, 16)

    return () => {
      gsap.ticker.remove(frame)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
      themeObserver.disconnect()
      ro.disconnect()
      io.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [progress])

  return <div ref={host} aria-hidden className={className} />
}
