<h1 align="center">flux</h1>
<p align="center"><em>A few of my favorite ideas in mathematics — rendered to move.</em></p>

---

Some math is easier to *feel* than to read. **flux** is a small, growing collection of interactive visualizations of concepts I find beautiful — gradients sliding into alignment, waves unrolling into circles, fields flowing, matrices quietly bending space. Each one is a single self-contained page: drag it, orbit it, tune it, and the math answers back in real time.

No build step, no framework. Just open a page and play.

**[▶ Enter flux](https://raahimnawaz.github.io/flux/)**

<table>
<tr>
<td width="50%"><img src="docs/screenshot-2d-misaligned.png" alt="A point on a constraint curve where the objective gradient (orange) and constraint gradient (blue) point in different directions"></td>
<td width="50%"><img src="docs/screenshot-2d-tangent.png" alt="At the constrained optimum the two gradients line up and a level curve runs tangent to the constraint"></td>
</tr>
<tr>
<td align="center"><em>drag a point around a constraint…</em></td>
<td align="center"><em>…and watch the gradients fall into line.</em></td>
</tr>
</table>

---

## The collection

| Concept | Views | The feeling |
|---------|-------|-------------|
| **Lagrange multipliers** | [2D](lagrange/2d.html) · [3D](lagrange/3d.html) | Two gradients drift until they point the same way — `∇f = λ∇g` — and a curve kisses a contour at exactly that moment. |
| **Fourier transform** | [2D](fourier/2d.html) · [3D](fourier/3d.html) | A wave is a stack of spinning circles; wind a signal around a disc and its hidden frequencies tip it off-balance. |
| **The Jacobian** | [2D](jacobian/2d.html) · [3D](jacobian/3d.html) | An arm's reachable motions trace an ellipse — and flatten to a line the instant it stretches into a singularity. |
| **Eigenvectors** | [2D](eigen/2d.html) | The rare directions a matrix leaves untouched, only stretched — every other one gets turned. |
| **Vector fields** | [2D](fields/2d.html) | Every point holds a little arrow; let a particle go and it spirals, saddles, or orbits. |

---

## A closer look

**Lagrange multipliers** — maximize `f(x, y)` while staying on `g(x, y) = 0`. The optimum lands where a level curve of `f` runs *tangent* to the constraint, so their gradients align: `∇f = λ∇g`. The **2D** page drags a point around the constraint and shows the two gradient arrows rotating into agreement; the **3D** page drapes the constraint over the objective surface as a ribbon whose crest is the answer.

**Fourier transform** — `X(f) = ∫ g(t) e^(−2πift) dt`. The **2D** page draws a Fourier series as a chain of rotating vectors (epicycles) tracing out square, sawtooth, and triangle waves, ringing overshoot and all. The **3D** page *winds* a two-tone signal around a cylinder; when the winding frequency matches a tone hidden in the signal, the coil's center of mass swings off-axis and a live spectrum spikes.

**The Jacobian** — the matrix turning joint motion into hand motion. The **2D** page is a two-link arm with a manipulability ellipse that collapses to a line when the arm stretches straight (a singularity). The **3D** page is a spatial arm whose velocity ellipsoid is drawn live from the SVD of its Jacobian.

**Eigenvectors** — tune a 2×2 matrix and drag a probe around the unit circle; it lights up on the directions the matrix only scales, and dissolves into pure rotation when those directions go imaginary.

**Vector fields** — `ẋ = Ax` paints an arrow at every point. Click to release particles and watch the trajectories; the fixed point at the origin sorts itself into a spiral, saddle, node, or center in real time.

---

## Play with it locally

No install:

```bash
open index.html            # macOS
xdg-open index.html        # Linux
start index.html           # Windows
```

or serve it (nicer for the 3D pages):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Everything is vanilla HTML/CSS/JS. The 3D pages (`*/3d.html`) pull in [Three.js](https://threejs.org/) from a CDN — that's the only dependency, and there's no build step.

```
index.html            the way in
lagrange/2d · 3d
fourier/2d · 3d
jacobian/2d · 3d
eigen/2d
fields/2d
docs/                 stills
```

## Still unfolding

More concepts I'd like to give the same treatment: **optimization** (descent paths racing down a loss landscape), **Kalman filtering** (a covariance ellipse tightening as measurements land), **Lie groups / SE(3)** (rigid motion on a manifold), and 3D versions of the eigen and field pages.

## License

MIT — see [LICENSE](LICENSE).
