# Math, Made Interactive — A Visual Lab

A growing collection of single-file, interactive visualizations of the mathematics behind **robotics, control, and signal processing** — the ideas that are far easier to *see move* than to read. Drag, orbit, and tune each one; the math updates live. No build step, no dependencies beyond a single 3D library.

**[▶ Live demo](https://raahimnawaz.github.io/lagrange-methods-robotics/)** — the landing page links every visualization.

> This repo began as a focused study of Lagrange multipliers and grew into a general lab for visualizing the math I find interesting. Each concept gets a flat 2D view and, where it helps, a 3D one.

<table>
<tr>
<td width="50%"><img src="docs/screenshot-2d-misaligned.png" alt="A generic point on the constraint: the objective gradient (orange) and constraint gradient (blue) point in different directions"></td>
<td width="50%"><img src="docs/screenshot-2d-tangent.png" alt="At the constrained optimum: the gradients are collinear and a level curve runs tangent to the constraint"></td>
</tr>
<tr>
<td align="center"><em>Lagrange, 2D — a generic point (∇f and ∇g disagree)…</em></td>
<td align="center"><em>…versus the constrained optimum (∇f = λ∇g, tangent to a contour).</em></td>
</tr>
</table>

---

## What's inside

| # | Concept | Views | The idea |
|---|---------|-------|----------|
| 01 | **Lagrange multipliers** | [2D](lagrange/2d.html) · [3D](lagrange/3d.html) | At a constrained optimum the constraint is tangent to a level set of the objective, so `∇f = λ∇g`. The geometry inside trajectory optimization, MPC, and KKT. |
| 02 | **Fourier transform** | [2D](fourier/2d.html) · [3D](fourier/3d.html) | Every periodic signal is a sum of pure rotations. Epicycles build up a waveform; winding a signal around a circle makes its frequencies fall out as off-center mass. |
| 03 | **The Jacobian** | [2D](jacobian/2d.html) · [3D](jacobian/3d.html) | The matrix mapping joint velocity to end-effector velocity. Its columns span every reachable hand motion — and collapse at a singularity. |
| 04 | **Eigenvectors & eigenvalues** | [2D](eigen/2d.html) | The directions a matrix doesn't rotate: `Av = λv`. Stability, vibration modes, PCA, diagonalization. |
| 05 | **Vector fields & phase portraits** | [2D](fields/2d.html) | `ẋ = Ax` assigns an arrow to every point; the eigenvalues of `A` classify the fixed point as a spiral, saddle, node, or center. |

### On the bench
Optimization · Kalman filtering · Lie groups SE(3) · 3D eigen & flows.

---

## The visualizations in a bit more depth

### 01 — Lagrange multipliers
Maximize `f(x, y)` subject to `g(x, y) = 0`. The right optimality condition isn't `∇f = 0`; it's that you can't improve `f` by moving *along* the constraint, which happens exactly when `∇f` is parallel to `∇g`:

```
∇f = λ ∇g        (stationarity)
g(x, y) = 0      (feasibility)
```

The scalar **λ** is the *shadow price* — how fast the optimal value moves as you relax the constraint. `∇f = λ∇g` is the equality-constraint case of the **KKT conditions** every constrained robotics solver is built on (trajectory optimization, MPC, constrained IK, contact dynamics). The **2D** view drags a point around the constraint and shows the gradients rotating into alignment; the **3D** view drapes the constraint over the objective surface as a ribbon whose high point is the constrained optimum.

### 02 — Fourier transform
`X(f) = ∫ g(t) e^(−2πift) dt`. The **2D** view draws a Fourier series as a chain of rotating vectors (epicycles): each term is one spinning vector, and the tip traces the partial sum for square, sawtooth, and triangle waves — including the persistent **Gibbs** overshoot. The **3D** view *winds* a two-tone signal around a cylinder at a tunable frequency; when the winding frequency matches a tone, the coil's center of mass lurches off-axis and the live spectrum spikes at 3 Hz and 7 Hz.

### 03 — The Jacobian
Forward kinematics differentiated gives **J**; each column is one joint's contribution to end-effector velocity. The **2D** view is a two-link planar arm with a manipulability *ellipse* — drive it to full extension and `det J → 0`, the ellipse collapses to a line, and the arm loses a DOF (a **kinematic singularity**). The **3D** view is a spatial 3-DOF arm whose velocity *ellipsoid* is computed live from the SVD of J, with Yoshikawa's manipulability measure `w = √det(JJᵀ)`.

### 04 — Eigenvectors & eigenvalues
Tune a live 2×2 matrix and drag a probe around the unit circle; its image `Av` lights up when `v` lands on an eigen-direction (`Av = λv`), and disappears into pure rotation when the eigenvalues go complex. Eigenvalues govern stability, natural frequencies, PCA axes, and diagonalization.

### 05 — Vector fields & phase portraits
`ẋ = Ax` draws a flow arrow at every point; click to release particles and watch them integrate (RK4). The fixed point at the origin is classified from the trace and determinant — stable/unstable node, saddle, spiral, or center — with the eigen-directions drawn as invariant lines.

---

## Run it

No build, no install:

```bash
open index.html            # macOS
xdg-open index.html        # Linux
start index.html           # Windows
```

or serve locally (avoids CDN/file-protocol quirks for the 3D pages):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Everything is vanilla HTML/CSS/JS. The 3D views (`*/3d.html`) use [Three.js](https://threejs.org/) via a single CDN `<script>` tag; there is no other dependency and no build step.

### Deploy the live demo (GitHub Pages)

```
Settings → Pages → Build and deployment → Source: Deploy from a branch
Branch: main   Folder: / (root)
```

The demo goes live at `https://raahimnawaz.github.io/lagrange-methods-robotics/`.

## Layout

```
index.html            landing / hub
lagrange/2d.html      · lagrange/3d.html
fourier/2d.html       · fourier/3d.html
jacobian/2d.html      · jacobian/3d.html
eigen/2d.html
fields/2d.html
docs/                 screenshots
```

## Roadmap

- [ ] **Optimization** — gradient descent, momentum, and Newton steps across a loss landscape.
- [ ] **Kalman filtering** — predict/update on a noisy track, with the covariance ellipse shrinking as measurements arrive.
- [ ] **Lie groups SE(3)** — rigid-body motion as a group: twists, the exponential map, and interpolation on the manifold.
- [ ] **3D eigen & flows** — eigenvectors of a 3×3 map and phase portraits in three dimensions.
- [ ] **Lagrange, part 2** — a toy single-waypoint trajectory-optimization problem solved via the same stationarity condition, turning the KKT connection from *asserted* into *demonstrated*.

## License

MIT — see [LICENSE](LICENSE).
