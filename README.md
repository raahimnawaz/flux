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
| **Fourier transform** | [2D](fourier/2d.html) · [3D](fourier/3d.html) | A wave is a stack of spinning circles; wind a signal around a disc and its hidden frequencies tip it off-balance. |
| **Vector fields & flow** | [2D](fields/2d.html) · [3D](fields/3d.html) · [flux/curl](fields/flux-curl.html) | Every point holds an arrow. Let particles go and they spiral, orbit, or wind around a Lorenz butterfly — while a paddlewheel reads off the curl. |
| **The Jacobian** | [2D](jacobian/2d.html) · [3D](jacobian/3d.html) | An arm's reachable motions trace an ellipse — and flatten to a line the instant it stretches into a singularity. |
| **Optimization** | [2D](optimization/2d.html) | Three optimizers race downhill: gradient descent zig-zags, momentum glides, Newton reads the curvature and cuts straight to the bottom. |
| **Lagrange multipliers** | [2D](lagrange/2d.html) · [3D](lagrange/3d.html) | Two gradients drift until they point the same way — `∇f = λ∇g` — and a curve kisses a contour at exactly that moment. |
| **The foundations** | [derivative & integral](calculus/derivative-integral.html) · [Taylor](calculus/taylor.html) | Slope and area are one idea backwards; and any curve can be rebuilt from a single point, one derivative at a time. |
| **Eigenvectors** | [2D](eigen/2d.html) · [3D](eigen/3d.html) | The rare directions a matrix leaves untouched, only stretched — every other one gets turned. In 3D some axis always survives, and a complex pair spares a whole spinning plane. |
| **Kalman filter** | [2D](kalman/2d.html) | Fuse a guess with a noisy measurement and track the truth better than either alone; the uncertainty ellipse breathes with each step. |
| **Lie groups · SE(3)** | [3D](lie/se3.html) | Any rigid motion is one screw — a rotation about an axis and a slide along it; the exponential map winds a twist into that helix. |
| **Learning from data** | [Monte Carlo](learning/montecarlo.html) · [gradient descent](learning/regression.html) · [k-means](learning/kmeans.html) · [neural net](learning/neural-net.html) | Darts estimate π inside a 1/√n funnel; a line slides onto data as its parameters roll down a loss bowl; centres find groups nobody labelled; a small network bends its boundary around spirals by backpropagation. |

*On the bench:* convolution.

---

## A closer look

**Fourier transform** — `X(f) = ∫ g(t) e^(−2πift) dt`. The **2D** page draws a Fourier series as a chain of rotating vectors (epicycles) tracing square, sawtooth, and triangle waves, ringing overshoot and all. The **3D** page *winds* a two-tone signal around a cylinder; when the winding frequency matches a tone, the coil's center of mass lurches off-axis and the live spectrum spikes.

**Vector fields & flow** — `ẋ = f(x)` paints an arrow at every point. The **2D** phase plane lets you click to drop RK4 particles and classifies the fixed point (spiral / saddle / node / center) from the trace and determinant. The **3D** page sweeps thousands of tracers along linear flows and the nonlinear **Lorenz** attractor. The **flux & curl** page drags a probe through the field — a ring breathes with the divergence, a paddlewheel spins with the curl.

**The Jacobian** — each column of **J** is one joint's contribution to end-effector velocity. The **2D** two-link arm shows a manipulability *ellipse* that collapses to a line at a singularity (`det J → 0`); the **3D** arm draws its velocity *ellipsoid* live from the SVD of J, with Yoshikawa's measure `w = √det(JJᵀ)`.

**Optimization** — three methods race down an ill-conditioned quadratic valley from a shared, draggable start. Gradient descent bounces between the walls, momentum accumulates velocity and glides through, and Newton's method rescales by the Hessian to reach the minimum in a handful of steps.

**Lagrange multipliers** — maximize `f(x, y)` on a constraint `g = 0`; the optimum is where a level curve runs tangent to the constraint, so `∇f = λ∇g`. The **2D** page rotates the gradients into alignment; the **3D** page drapes the constraint over the objective as a ribbon whose crest is the answer.

**The foundations** — the *derivative & integral* page slides a point along a curve while, below, the accumulated-area curve's slope tracks the height above it — the Fundamental Theorem of Calculus, live. The *Taylor* page grows a polynomial term by term onto sin, eˣ, and 1/(1−x), including the radius of convergence past which it diverges.

**Eigenvectors** — the **2D** page tunes a live 2×2 matrix and drags a probe around the unit circle; its image lights up on the eigen-directions (`Av = λv`) and dissolves into pure rotation when the eigenvalues go complex. The **3D** page takes it up a dimension, where the characteristic polynomial is a cubic and so always has a real root: *every* real 3×3 map fixes at least one line. The other two eigenvalues either give two more axes or a conjugate pair `a ± bi`, which has no real eigenvector at all — what it spares is a **plane**, the null space of `A² − 2aA + (a²+b²)I`, on which A acts as a rotation by `θ = atan2(b, a)` and a scale by `r = √(a²+b²)`. Edit the matrix and directions drift across the unit sphere onto whichever invariant subspace wins; the ellipsoid alongside is the *singular*-value picture, which lines up with the eigen-axes only when A is symmetric.

**Kalman filter** — a 2-D constant-velocity filter tracks a hidden path from noisy measurements: **predict** grows the covariance ellipse, **update** shrinks it toward each measurement, and the estimate stays far cleaner than the raw sensor.

**Lie groups · SE(3)** — a rigid-body pose is an element of the group **SE(3) = SO(3) ⋉ ℝ³**; its tangent space, the Lie algebra **𝔰𝔢(3)**, is the space of twists `ξ = (v, ω)`. The **3D** page sets a target pose from its six numbers and reads off the equivalent screw (Chasles): rotation `R = exp([ω]×)` by Rodrigues, translation `t = V(ω)·v` through the left-Jacobian that couples rotation *into* translation — which is exactly why the exponential map `exp(sξ)` sweeps out a *helix* around the screw axis, not a straight line. A naïve lerp of position and rotation separately runs alongside for contrast, leaving the geodesic and rejoining only at the endpoints. The math under pose-graph SLAM, IMU pre-integration, and screw-based motion planning.

**Learning from data** — four of the basic moves of machine learning. **Monte Carlo** throws darts at a unit square; four times the share inside the quarter circle estimates π, and a dozen independent runs squeeze into the `±1.96σ/√n` band together, the rate every sampling method lives by. **Gradient descent** fits `ŷ = wx + b` while the same steps trace a path over exact contours of the mean squared error; the learning rate is set as a share of the stability limit `η_max = 2/λ_max(H)`, so past 1.0 it diverges on cue, and centering x shrinks the condition number until the zig-zag disappears (batch, mini-batch and stochastic gradients included). **k-means** alternates assign and update over a shaded Voronoi diagram, with random or k-means++ starts and the inertia read out so bad local minima show. **The neural net** is a from-scratch tanh MLP with hand-written backpropagation and a choice of plain gradient descent, momentum or Adam, trained live on circles, XOR, moons and spirals; zero hidden layers is logistic regression, and it fails on all four.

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
fourier/2d · 3d
fields/2d · 3d · flux-curl
jacobian/2d · 3d
optimization/2d
lagrange/2d · 3d
calculus/derivative-integral · taylor
eigen/2d · 3d
kalman/2d
lie/se3
docs/                 stills
```

## Still unfolding

Another concept I'd like to give the same treatment: **convolution** — one signal sliding across another, the operation behind filters and CNNs.

## License

MIT — see [LICENSE](LICENSE).
