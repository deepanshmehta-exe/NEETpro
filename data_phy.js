window.chapterContent = window.chapterContent || {};
Object.assign(window.chapterContent, {
    "phy-c11-1": {
        title: "Physical World and Measurement",
        notes: `
            <h3>Units and Measurements</h3>
            <p><strong>System of Units:</strong> The SI system is universally accepted. The 7 base units are meter (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), and candela (cd). Supplementary units: radian (rad) for plane angle, steradian (sr) for solid angle.
            <strong>Significant Figures:</strong> All non-zero digits are significant. Zeros between non-zero digits are significant. Trailing zeros without a decimal are not significant. During addition/subtraction, the result should retain as many decimal places as the number with the least decimal places. During multiplication/division, the result should retain as many significant figures as the number with the least significant figures.
            <strong>Errors in Measurement:</strong> 
            - <i>Absolute Error (Δa):</i> Difference between true value and measured value.
            - <i>Relative Error:</i> Δa_mean / a_mean.
            - <i>Percentage Error:</i> (Δa_mean / a_mean) × 100%.
            - <i>Combination of Errors:</i> If Z = A^p B^q / C^r, then (ΔZ/Z) = p(ΔA/A) + q(ΔB/B) + r(ΔC/C).
            <strong>Dimensional Analysis:</strong> Expressing a physical quantity in terms of M (mass), L (length), T (time). E.g., Force = [M L T^-2], Work/Energy/Torque = [M L^2 T^-2], Pressure/Stress/Modulus of Elasticity = [M L^-1 T^-2]. Principle of Homogeneity states that dimensions on both sides of an equation must be identical. Constants like π, e, and trigonometric ratios are dimensionless.</p>
        `,
        points: [
            "1 light year (ly) = 9.46 × 10^15 m (distance travelled by light in a year).",
            "1 Astronomical Unit (AU) = 1.496 × 10^11 m (average distance between Earth and Sun).",
            "1 parsec = 3.26 ly = 3.08 × 10^16 m (distance at which 1 AU subtends an angle of 1 second of arc).",
            "Pitch of a screw gauge = (Distance moved by the screw) / (Number of full rotations given).",
            "Least count of vernier calliper = 1 MSD - 1 VSD (Main Scale Division - Vernier Scale Division).",
            "Angle (radian) = arc length / radius. It is a dimensionless quantity but has a unit.",
            "Planck's constant (h) and angular momentum have the same dimensional formula: [M L^2 T^-1].",
            "Gravitational constant (G) has the dimensions: [M^-1 L^3 T^-2]."
        ],
        flashcards: [
            { q: "What is the dimensional formula for Gravitational Constant (G)?", a: "[M^-1 L^3 T^-2]" },
            { q: "Which quantity has the unit radian but no dimensions?", a: "Plane Angle" },
            { q: "If the radius of a sphere has an error of 2%, what is the percentage error in its volume?", a: "6% (Volume depends on r^3)" },
            { q: "What are the dimensions of Planck's Constant (h)?", a: "[M L^2 T^-1]" },
            { q: "What is the SI unit of solid angle?", a: "Steradian (sr)" },
            { q: "Name two physical quantities having the dimensional formula [M L^2 T^-2].", a: "Work, Energy, Torque" },
            { q: "What is the largest practical unit of astronomical distance?", a: "Parsec" },
            { q: "How many significant figures are in 0.00340?", a: "Three (3, 4, and the final 0)" },
            { q: "What principle is used to check the correctness of physical equations?", a: "Principle of Dimensional Homogeneity" },
            { q: "State the formula for percentage error.", a: "(Mean absolute error / Mean value) × 100" }
        ]
    },
    "phy-c11-2": {
        title: "Kinematics",
        notes: `
            <h3>Motion in a Straight Line</h3>
            <p><strong>Distance and Displacement:</strong> Distance is a scalar (path length). Displacement is a vector (shortest distance between initial and final points).
            <strong>Speed and Velocity:</strong> Speed = distance/time. Velocity = displacement/time. Average speed = total distance / total time. If an object travels equal distances with speeds v1 and v2, avg speed = 2v1v2/(v1+v2).
            <strong>Acceleration:</strong> Rate of change of velocity. a = dv/dt = v(dv/dx).
            <strong>Equations of Uniformly Accelerated Motion:</strong>
            1. v = u + at
            2. s = ut + 1/2 at^2
            3. v^2 = u^2 + 2as
            4. Distance travelled in the nth second: Sn = u + a/2(2n - 1).
            <strong>Graphs:</strong> Slope of x-t graph gives velocity. Slope of v-t graph gives acceleration. Area under v-t graph gives displacement.</p>

            <h3>Motion in a Plane</h3>
            <p><strong>Vectors:</strong> Addition by Triangle/Parallelogram law. R = √(A^2 + B^2 + 2AB cosθ). Dot product: A.B = AB cosθ (gives scalar). Cross product: A × B = AB sinθ n^ (gives vector perpendicular to both).
            <strong>Projectile Motion:</strong> Motion under constant acceleration (gravity). 
            - Equation of trajectory: y = x tanθ - (gx^2)/(2u^2 cos^2θ).
            - Time of flight (T): 2u sinθ / g.
            - Maximum height (H): u^2 sin^2θ / 2g.
            - Horizontal Range (R): u^2 sin(2θ) / g. Range is maximum at 45°. R is same for angles θ and (90-θ).
            <strong>Uniform Circular Motion:</strong> Velocity changes continuously (direction changes). Centripetal acceleration, ac = v^2/r = ω^2 r, directed towards the center.</p>
        `,
        points: [
            "For a particle thrown vertically upwards, the time of ascent equals the time of descent (if air resistance is negligible).",
            "At the highest point of a projectile's path, its velocity is minimum (u cosθ) and strictly horizontal.",
            "If a body starts from rest under constant acceleration, distances travelled in successive equal time intervals are in the ratio 1:3:5:7...",
            "In uniform circular motion, work done by the centripetal force is always zero because force and displacement are perpendicular.",
            "Angular velocity (ω) = dθ/dt. Relation with linear velocity: v = ωr.",
            "For maximum range (Rmax = u^2/g), the angle of projection must be 45°. At this angle, Maximum height H = Rmax / 4.",
            "Area under the acceleration-time (a-t) graph gives the change in velocity."
        ],
        flashcards: [
            { q: "What is the formula for the time of flight of a projectile?", a: "T = (2u sinθ) / g" },
            { q: "What angle of projection gives the maximum horizontal range?", a: "45 degrees" },
            { q: "What is the relation between linear velocity (v) and angular velocity (ω)?", a: "v = ωr" },
            { q: "In a v-t graph, what does the area under the curve represent?", a: "Displacement" },
            { q: "What is the velocity of a projectile at its maximum height?", a: "u cosθ (horizontal component only)" },
            { q: "If A.B = 0, what is the angle between vectors A and B?", a: "90 degrees (they are perpendicular)" },
            { q: "What is the formula for distance travelled in the nth second?", a: "Sn = u + a/2(2n - 1)" },
            { q: "In uniform circular motion, what is the direction of acceleration?", a: "Towards the center (Centripetal)" },
            { q: "What is the ratio of distances covered in successive equal time intervals by a freely falling body?", a: "1 : 3 : 5 : 7" },
            { q: "At what angle are the Range and Maximum Height of a projectile equal?", a: "θ = tan^-1(4)" }
        ]
    },
    "phy-c11-3": {
        title: "Laws of Motion",
        notes: `
            <h3>Newton's Laws</h3>
            <p><strong>First Law (Law of Inertia):</strong> A body continues in its state of rest or uniform motion unless acted upon by a net external force. Defines Inertia (mass is the measure of inertia).
            <strong>Second Law:</strong> Rate of change of momentum is proportional to the applied force. F = dp/dt. If mass is constant, F = ma. Impulse (J) = F × Δt = Δp (Change in momentum). Area under F-t graph gives Impulse.
            <strong>Third Law:</strong> To every action, there is an equal and opposite reaction. Action and reaction act on different bodies simultaneously.
            <strong>Conservation of Linear Momentum:</strong> If F_net = 0, then initial momentum = final momentum (m1u1 + m2u2 = m1v1 + m2v2). Example: Recoil of a gun (V_recoil = -mv/M).</p>

            <h3>Friction</h3>
            <p>Friction opposes impending or actual relative motion.
            <strong>Static Friction (fs):</strong> Self-adjusting force. Maximum value is Limiting friction: fs_max = μs N.
            <strong>Kinetic Friction (fk):</strong> fk = μk N. Always μk < μs.
            <strong>Angle of Repose (θ):</strong> Minimum angle of an inclined plane at which a body just begins to slide. tanθ = μs. Angle of friction is equal to the angle of repose.
            <strong>Rolling Friction:</strong> Much smaller than sliding friction, which is why ball bearings are used.</p>

            <h3>Circular Motion Dynamics</h3>
            <p>Centripetal force (Fc) is required for circular motion: Fc = mv^2/r = mrω^2. It is provided by tension, gravity, or friction.
            <strong>Banking of Roads:</strong> For a car turning on a banked road (angle θ) with friction, max safe speed is v_max = √[rg(μs + tanθ)/(1 - μs tanθ)]. If friction is zero, v = √(rg tanθ).
            <strong>Vertical Circle:</strong> Motion of a mass tied to a string. Minimum speed at lowest point to complete the circle = √(5gr). Minimum speed at highest point = √(gr). Tension difference between bottom and top is 6mg.</p>
        `,
        points: [
            "In an elevator accelerating upwards with 'a', apparent weight = m(g+a). Accelerating downwards, apparent weight = m(g-a). Free fall (a=g) makes apparent weight zero.",
            "Rocket propulsion is based on the principle of conservation of linear momentum and Newton's Third Law. Thrust = u(dm/dt).",
            "A block pushed against a rough vertical wall by a force F will not fall if friction f = μF ≥ mg.",
            "Kinetic friction is independent of the area of contact and relative velocity.",
            "Pseudo force (F = -ma0) must be applied when solving mechanics problems from a non-inertial (accelerating) frame of reference.",
            "When a bullet is fired into a block and gets embedded, kinetic energy is lost but linear momentum is conserved."
        ],
        flashcards: [
            { q: "What is the formula for Impulse?", a: "Force × Time interval = Change in Momentum (Δp)" },
            { q: "What is the apparent weight of a person in a freely falling elevator?", a: "Zero" },
            { q: "Which friction is self-adjusting?", a: "Static friction" },
            { q: "What is the relationship between the angle of repose (θ) and coefficient of static friction (μs)?", a: "tanθ = μs" },
            { q: "What is the minimum velocity required at the lowest point to complete a vertical circle?", a: "√(5gr)" },
            { q: "What provides the centripetal force for a car making a turn on an unbanked level road?", a: "Static friction between tires and road" },
            { q: "What is the formula for the recoil velocity of a gun of mass M firing a bullet of mass m at velocity v?", a: "V = -(mv)/M" },
            { q: "What gives the area under a Force-Time (F-t) graph?", a: "Impulse (or change in momentum)" },
            { q: "Is the coefficient of kinetic friction greater or less than the coefficient of static friction?", a: "Less than (μk < μs)" },
            { q: "What principle governs rocket propulsion?", a: "Conservation of linear momentum (or Newton's Third Law)" }
        ]
    },
    "phy-c11-4": {
        title: "Work, Energy and Power",
        notes: `
            <h3>Work</h3>
            <p>Work is the dot product of force and displacement. W = F.s = Fs cosθ.
            - Positive work (θ < 90°): Force acts in direction of motion (e.g., gravity on a falling body).
            - Negative work (θ > 90°): Force opposes motion (e.g., friction).
            - Zero work (θ = 90°): Force is perpendicular to displacement (e.g., centripetal force).
            Area under Force-Displacement (F-x) graph gives Work done.</p>

            <h3>Energy</h3>
            <p><strong>Kinetic Energy (KE):</strong> Energy due to motion. KE = 1/2 mv^2 = p^2 / 2m (where p is momentum).
            <strong>Work-Energy Theorem:</strong> Net work done by all forces = Change in Kinetic Energy (W_net = KE_final - KE_initial).
            <strong>Potential Energy (PE):</strong> Energy due to position or configuration. Exists only for conservative forces (Gravity, Electrostatic, Spring). Gravitational PE = mgh. Spring PE = 1/2 kx^2.
            <strong>Conservative vs Non-conservative forces:</strong> Work done by conservative forces (gravity) is path-independent and zero in a closed loop. Work done by non-conservative forces (friction, viscous drag) is path-dependent.</p>

            <h3>Power</h3>
            <p>Rate of doing work. P = dW/dt. Also, P = F.v (dot product of force and velocity). Unit: Watt (W) or Joule/second. 1 Horsepower (HP) = 746 W.</p>

            <h3>Collisions</h3>
            <p><strong>Elastic Collision:</strong> Both linear momentum and kinetic energy are conserved. If identical masses collide head-on elastically, they exchange their velocities.
            <strong>Inelastic Collision:</strong> Linear momentum is conserved, but kinetic energy is NOT conserved (lost as heat/sound).
            <strong>Perfectly Inelastic Collision:</strong> Bodies stick together after impact and move with a common velocity. Maximum loss of KE occurs here.
            <strong>Coefficient of Restitution (e):</strong> e = (Velocity of separation) / (Velocity of approach). e=1 for elastic, e=0 for perfectly inelastic, 0<e<1 for inelastic.</p>
        `,
        points: [
            "If linear momentum 'p' is increased by x%, the kinetic energy increases by [(1+x/100)^2 - 1] × 100%. (For small changes <5%, ΔE/E = 2 Δp/p).",
            "A heavy body and a light body having the same momentum: the light body has greater kinetic energy (since KE = p^2/2m).",
            "A heavy body and a light body having the same kinetic energy: the heavy body has greater momentum (since p = √(2mE)).",
            "Work done by a conservative force F is given by F = -dU/dx (negative gradient of potential energy).",
            "Stable equilibrium occurs at minimum PE (d^2U/dx^2 > 0). Unstable equilibrium occurs at maximum PE (d^2U/dx^2 < 0).",
            "1 kWh (kilowatt-hour) is the commercial unit of energy = 3.6 × 10^6 Joules."
        ],
        flashcards: [
            { q: "State the Work-Energy Theorem.", a: "Net work done on a body equals the change in its Kinetic Energy" },
            { q: "What is the relation between Kinetic Energy (K) and Momentum (p)?", a: "K = p^2 / 2m" },
            { q: "If two bodies of different masses have the same momentum, which has higher kinetic energy?", a: "The lighter body" },
            { q: "What is the value of the coefficient of restitution (e) for a perfectly elastic collision?", a: "e = 1" },
            { q: "What represents the area under a Force-Displacement graph?", a: "Work Done" },
            { q: "Give an example of a non-conservative force.", a: "Friction (or Viscous drag)" },
            { q: "How much is 1 Horsepower in Watts?", a: "746 W" },
            { q: "What are the conditions for stable equilibrium in terms of Potential Energy (U)?", a: "Potential energy is minimum (dU/dx = 0, d^2U/dx^2 > 0)" },
            { q: "In which type of collision is kinetic energy not conserved?", a: "Inelastic collision" },
            { q: "What is the work done by the centripetal force in circular motion?", a: "Zero (since force is perpendicular to displacement)" }
        ]
    },
    "phy-c11-5": {
        title: "Rotational Motion",
        notes: `
            <h3>Center of Mass (COM)</h3>
            <p>The point where the entire mass of a system is assumed to be concentrated. X_com = (m1x1 + m2x2) / (m1 + m2). The COM of a uniform rod is at its center (L/2). For a semi-circular ring, COM is at 2R/π from center. For a semi-circular disc, COM is at 4R/3π.
            If no external force acts, the velocity of the COM remains constant (momentum is conserved).</p>

            <h3>Torque and Angular Momentum</h3>
            <p><strong>Torque (τ):</strong> Rotational analogue of force. τ = r × F. Also, τ = Iα (Moment of inertia × Angular acceleration).
            <strong>Angular Momentum (L):</strong> Rotational analogue of linear momentum. L = r × p. Also, L = Iω.
            <strong>Conservation of Angular Momentum:</strong> If net external torque (τ_ext) is zero, L is constant (I1ω1 = I2ω2). Examples: A diver tucking their body to spin faster, or an ice skater pulling arms in to decrease I and increase ω.</p>

            <h3>Moment of Inertia (I)</h3>
            <p>I = Σmr^2. It depends on mass, size, shape, and position of the axis of rotation.
            - Ring / Hollow Cylinder about central axis: I = MR^2.
            - Disc / Solid Cylinder about central axis: I = MR^2 / 2.
            - Solid Sphere about diameter: I = 2/5 MR^2.
            - Hollow Sphere about diameter: I = 2/3 MR^2.
            - Thin Rod about center: I = ML^2 / 12. About end: I = ML^2 / 3.
            <strong>Radius of Gyration (k):</strong> The perpendicular distance from axis where entire mass can be assumed concentrated. I = Mk^2.
            <strong>Theorems:</strong> Parallel Axis Theorem: I = I_com + Md^2. Perpendicular Axis Theorem (for planar bodies only): I_z = I_x + I_y.</p>

            <h3>Rolling Motion</h3>
            <p>Pure rolling (no slipping) is a combination of translation and rotation. v_com = ωR.
            <strong>Kinetic Energy of Rolling:</strong> Total KE = Translation KE + Rotational KE = 1/2 Mv^2 + 1/2 Iω^2.
            <strong>Rolling down an incline:</strong> Acceleration a = (g sinθ) / [1 + (I/MR^2)] or (g sinθ) / [1 + (k^2/R^2)]. Solid sphere has the highest acceleration and reaches the bottom first (since k^2/R^2 is lowest = 2/5).</p>
        `,
        points: [
            "The center of mass of a system of two particles lies on the line joining them and is closer to the heavier particle.",
            "Internal forces can change the kinetic energy of a system (like an explosion) but cannot change the motion of the center of mass.",
            "Cross product is anti-commutative: A × B = -(B × A).",
            "When a solid sphere, solid cylinder, and a ring are released simultaneously from an incline, the solid sphere reaches the bottom first, and the ring reaches last.",
            "Friction is absolutely necessary for pure rolling on an inclined plane. Minimum friction required: μ = (tanθ) / [1 + (MR^2/I)].",
            "Work done by friction in pure rolling is zero because the point of contact is momentarily at rest."
        ],
        flashcards: [
            { q: "What is the condition for the conservation of angular momentum?", a: "Net external torque must be zero" },
            { q: "What is the Moment of Inertia of a solid sphere about its diameter?", a: "2/5 MR^2" },
            { q: "Where does the center of mass of a uniform semi-circular ring lie?", a: "At a distance of 2R/π from the center" },
            { q: "State the Parallel Axis Theorem.", a: "I = I_com + Md^2" },
            { q: "What is the formula for the radius of gyration (k)?", a: "k = √(I/M)" },
            { q: "Which object reaches the bottom of an incline first: Solid Sphere, Disc, or Ring?", a: "Solid Sphere" },
            { q: "What happens to the angular velocity of a spinning skater when they pull their arms inwards?", a: "It increases (because Moment of Inertia decreases)" },
            { q: "What is the condition for pure rolling velocity?", a: "v_com = ωR" },
            { q: "What is the rotational analogue of mass?", a: "Moment of Inertia" },
            { q: "What is the work done by static friction during pure rolling on an incline?", a: "Zero" }
        ]
    },
    "phy-c11-6": {
        title: "Gravitation",
        notes: `
            <h3>Kepler's Laws of Planetary Motion</h3>
            <p>1. <strong>Law of Orbits:</strong> All planets move in elliptical orbits with the Sun at one of the foci.
            2. <strong>Law of Areas:</strong> The line joining a planet to the Sun sweeps out equal areas in equal intervals of time (dA/dt = constant). This is a consequence of Conservation of Angular Momentum (L = 2m(dA/dt)). A planet moves faster when closer to the Sun (Perihelion) and slower when farther (Aphelion).
            3. <strong>Law of Periods:</strong> The square of the time period of revolution is proportional to the cube of the semi-major axis (T^2 ∝ a^3).</p>

            <h3>Universal Law of Gravitation</h3>
            <p>Every mass attracts every other mass with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them. 
            F = G(m1m2)/r^2. Vector form: F12 = -G(m1m2/r^2) r^. G = 6.67 × 10^-11 N m^2 kg^-2. It is a central, conservative force.</p>

            <h3>Acceleration Due to Gravity (g)</h3>
            <p>g = GM/R^2 (at the surface of the Earth). g is independent of the mass of the falling object.
            <strong>Variation of g:</strong>
            - <i>With altitude (h):</i> g' = g(1 - 2h/R) for h << R.
            - <i>With depth (d):</i> g' = g(1 - d/R). Gravity becomes zero at the center of the Earth.
            - <i>With latitude (λ) due to rotation:</i> g' = g - Rω^2 cos^2(λ). Minimum at the equator (λ=0), maximum at the poles (λ=90°).</p>

            <h3>Gravitational Potential and Energy</h3>
            <p><strong>Gravitational Potential Energy (U):</strong> Work done in bringing a mass from infinity to a point. U = -GMm/r.
            <strong>Gravitational Potential (V):</strong> Potential energy per unit mass. V = -GM/r. Relation with field: E = -dV/dr.</p>

            <h3>Satellites and Escape Speed</h3>
            <p><strong>Escape Speed (ve):</strong> Minimum speed to escape Earth's gravity. ve = √(2GM/R) = √(2gR). For Earth, ve ≈ 11.2 km/s. It is independent of the mass and direction of projection.
            <strong>Orbital Speed (vo):</strong> Speed required to orbit close to Earth. vo = √(GM/R) = √(gR) ≈ 7.9 km/s. Relation: ve = √2 vo.
            <strong>Geostationary Satellite:</strong> Time period = 24 hrs. Revolves in equatorial plane. Height ≈ 36,000 km.
            <strong>Polar Satellite:</strong> Orbit is pole-to-pole. Time period ≈ 100 minutes. Used for remote sensing.</p>
        `,
        points: [
            "If a tunnel is dug through the center of the Earth and a mass is dropped in, it will execute Simple Harmonic Motion (SHM) with a time period T = 2π√(R/g) ≈ 84.6 minutes.",
            "Total Energy of a revolving satellite is E = -GMm / (2r). Kinetic Energy K = +GMm / (2r). Potential Energy U = -GMm / r. Therefore, E = -K = U/2.",
            "Weightlessness in a satellite is due to the state of free fall; gravity provides the exact necessary centripetal force.",
            "The value of G was first experimentally determined by Henry Cavendish using a torsional balance.",
            "A geostationary satellite appears stationary relative to the Earth because its angular velocity matches the Earth's angular velocity."
        ],
        flashcards: [
            { q: "What is the relation between escape velocity (ve) and orbital velocity (vo) near the Earth's surface?", a: "ve = √2 vo" },
            { q: "What is the value of acceleration due to gravity at the center of the Earth?", a: "Zero" },
            { q: "Which of Kepler's laws is based on the conservation of angular momentum?", a: "Second Law (Law of Areas)" },
            { q: "Where on Earth is the acceleration due to gravity (g) maximum?", a: "At the poles" },
            { q: "What is the formula for the total energy of a satellite orbiting at radius r?", a: "E = -GMm / 2r" },
            { q: "Does the escape velocity of a body depend on its mass?", a: "No" },
            { q: "What is the height of a geostationary satellite from the surface of the Earth?", a: "Approximately 36,000 km" },
            { q: "What is the time period of a mass dropped into a tunnel through the center of the Earth?", a: "T = 2π√(R/g) (approx 84.6 mins)" },
            { q: "If the radius of the Earth shrinks by 1% while mass remains constant, what happens to 'g' on the surface?", a: "It increases by approximately 2%" },
            { q: "What is the gravitational potential (V) due to a point mass M at a distance r?", a: "V = -GM/r" }
        ]
    },
    "phy-c11-7": {
        title: "Properties of Bulk Matter",
        notes: `
            <h3>Mechanical Properties of Solids</h3>
            <p><strong>Elasticity:</strong> Property to regain original shape. Hooke's Law: Stress ∝ Strain (within elastic limit).
            <strong>Modulii of Elasticity:</strong> 
            - <i>Young's Modulus (Y):</i> Longitudinal stress / Longitudinal strain (Y = FL / AΔL). 
            - <i>Bulk Modulus (B):</i> Volumetric stress / Volumetric strain (B = -ΔP / (ΔV/V)). Compressibility (k) = 1/B.
            - <i>Shear Modulus (G or η):</i> Shear stress / Shear strain.
            <strong>Strain Energy:</strong> Energy stored in a stretched wire. U = 1/2 × Stress × Strain × Volume. Energy density = 1/2 × Stress × Strain.</p>

            <h3>Mechanical Properties of Fluids</h3>
            <p><strong>Pressure:</strong> P = F/A. Gauge pressure at depth h: P = ρgh.
            <strong>Pascal's Law:</strong> Pressure applied to an enclosed fluid is transmitted undiminished (e.g., Hydraulic lift).
            <strong>Archimedes' Principle:</strong> Buoyant force = weight of fluid displaced.
            <strong>Fluid Dynamics:</strong> Equation of Continuity (Av = constant; based on mass conservation). 
            <strong>Bernoulli's Theorem:</strong> P + 1/2 ρv^2 + ρgh = constant (based on energy conservation). Applications: Venturimeter, aerodynamic lift, Magnus effect.
            <strong>Viscosity:</strong> Internal friction. Newton's formula: F = -ηA(dv/dx). Stokes' Law: Viscous drag on a sphere F = 6πηrv. Terminal velocity v_t ∝ r^2.
            <strong>Surface Tension (S):</strong> Force per unit length (F/L) or Surface Energy per unit area. Excess pressure inside a liquid drop: 2S/R. Inside a soap bubble: 4S/R. Capillary rise: h = 2S cosθ / (rρg).</p>

            <h3>Thermal Properties of Matter</h3>
            <p><strong>Thermal Expansion:</strong> Linear (ΔL = αLΔT), Area (ΔA = βAΔT), Volume (ΔV = γVΔT). Relation: α = β/2 = γ/3. Water has anomalous expansion (max density at 4°C).
            <strong>Calorimetry:</strong> Heat Q = mcΔT. Latent heat Q = mL.
            <strong>Heat Transfer:</strong> Conduction (Rate dQ/dt = kA(T1-T2)/L), Convection (bulk motion), Radiation.
            <strong>Radiation Laws:</strong>
            - <i>Wien's Displacement Law:</i> λ_max × T = b (Constant). Determines temperature of stars.
            - <i>Stefan-Boltzmann Law:</i> Energy radiated E = σT^4. (σ = Stefan's constant).
            - <i>Newton's Law of Cooling:</i> Rate of cooling is proportional to temperature difference (dT/dt = -k(T - T0)).</p>
        `,
        points: [
            "Steel is more elastic than rubber because its Young's Modulus is higher (requires more stress for the same strain).",
            "When two soap bubbles of different radii connect, air flows from the smaller bubble (higher pressure) to the larger bubble (lower pressure).",
            "Terminal velocity of a spherical body falling through a viscous medium is directly proportional to the square of its radius.",
            "Water expands when cooled from 4°C to 0°C, causing ice to be less dense than water and float.",
            "A perfectly black body is one that completely absorbs all radiation incident on it, regardless of wavelength.",
            "According to Wien's Law, as an object gets hotter, its peak emission wavelength shifts towards the blue (shorter wavelength) end of the spectrum."
        ],
        flashcards: [
            { q: "What is the relation between α, β, and γ in thermal expansion?", a: "α : β : γ = 1 : 2 : 3" },
            { q: "Bernoulli's theorem is based on the conservation of which quantity?", a: "Energy" },
            { q: "Which material is more elastic: Steel or Rubber?", a: "Steel" },
            { q: "What is the formula for excess pressure inside a soap bubble?", a: "4S / R (where S is surface tension)" },
            { q: "What law states that the rate of cooling of a body is proportional to the temperature difference between the body and surroundings?", a: "Newton's Law of Cooling" },
            { q: "What does the Equation of Continuity (A1v1 = A2v2) imply?", a: "Conservation of mass" },
            { q: "At what temperature does water have its maximum density?", a: "4 degrees Celsius" },
            { q: "According to Stefan's Law, the energy radiated by a black body is proportional to what power of its absolute temperature?", a: "Fourth power (T^4)" },
            { q: "What law helps determine the surface temperature of stars based on their color?", a: "Wien's Displacement Law" },
            { q: "What represents the reciprocal of Bulk Modulus?", a: "Compressibility" }
        ]
    },
    "phy-c11-8": {
        title: "Thermodynamics",
        notes: `
            <h3>Zeroth and First Laws</h3>
            <p><strong>Zeroth Law:</strong> If systems A and B are each in thermal equilibrium with system C, they are in thermal equilibrium with each other. It defines the concept of Temperature.
            <strong>First Law:</strong> Conservation of energy for thermodynamic systems. ΔQ = ΔU + ΔW.
            - ΔQ: Heat supplied to the system (+ve if absorbed, -ve if released).
            - ΔU: Change in internal energy. U is a state function depending only on Temperature for ideal gases (ΔU = nCvΔT).
            - ΔW: Work done by the gas (+ve if expansion, -ve if compression). ΔW = PΔV. Area under P-V curve gives work done.</p>

            <h3>Thermodynamic Processes</h3>
            <p>1. <strong>Isothermal:</strong> Temperature is constant (ΔT=0). ΔU=0. ΔQ = ΔW = nRT ln(V2/V1). Boyle's law applies (PV = constant).
            2. <strong>Adiabatic:</strong> No heat exchange (ΔQ=0). ΔU = -ΔW. Equation: PV^γ = constant, TV^(γ-1) = const, T^γ P^(1-γ) = const. Work done = (P1V1 - P2V2) / (γ - 1). Slope of adiabatic curve is γ times steeper than isothermal curve.
            3. <strong>Isobaric:</strong> Pressure is constant. ΔW = PΔV. Charles's law applies (V/T = const).
            4. <strong>Isochoric:</strong> Volume is constant (ΔV=0). ΔW = 0. ΔQ = ΔU. Pressure law applies (P/T = const).
            5. <strong>Cyclic:</strong> Initial and final states are same. ΔU = 0. Net work = Area of closed loop.</p>

            <h3>Second Law & Engines</h3>
            <p><strong>Second Law:</strong> Indicates the direction of thermodynamic processes. 
            - <i>Kelvin-Planck statement:</i> No engine can have 100% efficiency. Heat cannot be completely converted to work.
            - <i>Clausius statement:</i> Heat cannot flow from a colder to a hotter body without external work.
            <strong>Carnot Engine:</strong> Ideal reversible engine. Efficiency η = 1 - (T2/T1), where T1 is Source Temp and T2 is Sink Temp (in Kelvin).
            <strong>Refrigerator (Heat Pump):</strong> Coefficient of Performance (COP), α = Q2 / W = T2 / (T1 - T2).</p>
        `,
        points: [
            "Internal energy (U) of an ideal gas depends solely on its absolute temperature.",
            "Molar specific heat at constant pressure (Cp) is greater than at constant volume (Cv). Relation: Cp - Cv = R (Mayer's Formula).",
            "The ratio of specific heats γ = Cp/Cv. For monoatomic gas γ=1.67, diatomic γ=1.4, polyatomic γ=1.33.",
            "Work done in a cyclic process is positive if the cycle on the P-V diagram is clockwise, and negative if anti-clockwise.",
            "A perfectly reversible engine operating between two temperatures has the maximum possible efficiency, and this efficiency is independent of the working substance."
        ],
        flashcards: [
            { q: "What is the formula for the efficiency of a Carnot Engine?", a: "η = 1 - (T2/T1)" },
            { q: "Which thermodynamic variable is kept constant in an adiabatic process?", a: "Heat (ΔQ = 0)" },
            { q: "What does the area enclosed by a P-V diagram for a cyclic process represent?", a: "Net Work Done" },
            { q: "What is the relation between Cp and Cv for an ideal gas?", a: "Cp - Cv = R (Mayer's relation)" },
            { q: "Which law of thermodynamics defines the concept of temperature?", a: "Zeroth Law of Thermodynamics" },
            { q: "What is the slope of an adiabatic curve on a P-V diagram compared to an isothermal curve?", a: "It is γ (gamma) times steeper" },
            { q: "Is work done by a gas during expansion positive or negative?", a: "Positive" },
            { q: "What is the internal energy change (ΔU) for an isothermal process?", a: "Zero (since ΔT = 0)" },
            { q: "State the equation for an adiabatic process involving Pressure and Volume.", a: "PV^γ = Constant" },
            { q: "Can the efficiency of a heat engine ever be 100%?", a: "No (according to the Second Law of Thermodynamics)" }
        ]
    },
    "phy-c11-9": {
        title: "Oscillations and Waves",
        notes: `
            <h3>Simple Harmonic Motion (SHM)</h3>
            <p>SHM is periodic motion where restoring force is directly proportional to displacement. F = -kx.
            <strong>Kinematics of SHM:</strong> 
            - Displacement: y = A sin(ωt + φ).
            - Velocity: v = Aω cos(ωt + φ) = ω√(A^2 - y^2). Max at mean position (v_max = Aω). Zero at extremes.
            - Acceleration: a = -ω^2 y. Max at extremes (a_max = Aω^2). Zero at mean position.
            <strong>Energy in SHM:</strong>
            - Potential Energy (PE): 1/2 mω^2 y^2.
            - Kinetic Energy (KE): 1/2 mω^2 (A^2 - y^2).
            - Total Energy (TE): 1/2 mω^2 A^2 (Constant). The frequency of KE and PE is twice the frequency of the oscillator.
            <strong>Pendulums & Springs:</strong> Simple pendulum T = 2π√(l/g). Seconds pendulum has T=2s. Spring mass system T = 2π√(m/k). Springs in series: 1/keq = 1/k1 + 1/k2. Springs in parallel: keq = k1 + k2.</p>

            <h3>Waves</h3>
            <p><strong>Types:</strong> Transverse (crests/troughs, particles perpendicular to motion, e.g., light, string waves) and Longitudinal (compressions/rarefactions, particles parallel to motion, e.g., sound).
            <strong>Wave Equation:</strong> y(x,t) = A sin(ωt - kx). Wave speed v = ω/k = fλ.
            <strong>Speed of Sound:</strong> Newton's formula: v = √(P/ρ). Laplace correction: v = √(γP/ρ). Speed increases with temperature (v ∝ √T) and humidity.
            <strong>Superposition Principle:</strong> 
            1. <i>Interference:</i> Constructive (Path diff = nλ) and Destructive (Path diff = (2n-1)λ/2).
            2. <i>Standing Waves:</i> Formed by superposition of identical waves traveling in opposite directions. Distance between successive nodes (or antinodes) is λ/2. Distance between a node and adjacent antinode is λ/4.
            - Strings/Open Organ Pipes: Frequencies are f, 2f, 3f... (all harmonics present). Fundamental f = v/2L.
            - Closed Organ Pipes: Frequencies are f, 3f, 5f... (only odd harmonics present). Fundamental f = v/4L.
            3. <i>Beats:</i> Superposition of two frequencies f1 and f2. Beat frequency = |f1 - f2|.
            <strong>Doppler Effect:</strong> Apparent frequency f' = f(v ± vo)/(v ∓ vs). (v=sound speed, vo=observer speed, vs=source speed). Approach increases frequency; recession decreases it.</p>
        `,
        points: [
            "In SHM, the phase difference between displacement and velocity is π/2, and between displacement and acceleration is π.",
            "Total Energy of a particle in SHM is directly proportional to the square of the amplitude (A^2).",
            "A seconds pendulum has a time period of 2 seconds and a length of approximately 1 meter on Earth.",
            "In a standing wave, the particles at nodes do not move, while particles at antinodes oscillate with maximum amplitude.",
            "The speed of sound in air is independent of pressure changes (at constant temperature) but increases with temperature and humidity.",
            "If the prong of a tuning fork is filed, its frequency increases. If it is loaded with wax, its frequency decreases."
        ],
        flashcards: [
            { q: "What is the formula for maximum velocity of a particle executing SHM?", a: "v_max = Aω" },
            { q: "What is the phase difference between velocity and acceleration in SHM?", a: "π/2 (90 degrees)" },
            { q: "What is the time period of a simple pendulum in a freely falling satellite?", a: "Infinity (since apparent g = 0)" },
            { q: "How many times does the Kinetic Energy reach its maximum in one complete cycle of SHM?", a: "Twice" },
            { q: "What is the formula for the speed of a transverse wave on a stretched string?", a: "v = √(T/μ) where T is tension and μ is mass per unit length" },
            { q: "What is the fundamental frequency of an open organ pipe of length L?", a: "v / 2L" },
            { q: "Which harmonics are present in a closed organ pipe?", a: "Only odd harmonics (1, 3, 5...)" },
            { q: "What is the distance between two consecutive nodes in a standing wave?", a: "λ/2" },
            { q: "What physical phenomenon causes beats?", a: "Superposition of two waves of slightly different frequencies" },
            { q: "According to Laplace's correction, the propagation of sound in a gas is which type of process?", a: "Adiabatic process" }
        ]
    },
    "phy-c12-1": {
        title: "Electrostatics",
        notes: `
            <h3>Electric Charges and Fields</h3>
            <p><strong>Properties of Charge:</strong> Quantized (Q = ±ne), Conserved, Invariant with speed.
            <strong>Coulomb's Law:</strong> Force between two point charges F = k(q1 q2)/r^2, where k = 1/(4πε0) = 9 × 10^9 N m^2/C^2 in vacuum. Vector form: F12 = k(q1 q2 / r^2) r^. Superposition principle applies for multiple charges.
            <strong>Electric Field (E):</strong> Force per unit charge. E = F/q0. Field due to a point charge E = kq/r^2. E-field lines originate from +ve, terminate at -ve, never intersect, and are perpendicular to equipotential surfaces.
            <strong>Electric Dipole:</strong> Two equal and opposite charges separated by 2a. Dipole moment p = q × 2a (direction -ve to +ve). Field on axial line: E = 2kp/r^3. Equatorial line: E = kp/r^3. Torque in uniform E-field: τ = p × E. Potential Energy U = -p.E.</p>

            <h3>Gauss's Law and Applications</h3>
            <p><strong>Electric Flux (ΦE):</strong> ΦE = ∮ E.dA = q_enclosed / ε0.
            <strong>Applications:</strong>
            - <i>Line charge (λ):</i> E = λ / (2πε0 r).
            - <i>Infinite plane sheet (σ):</i> E = σ / (2ε0) (independent of r).
            - <i>Conducting sphere (Radius R, charge Q):</i> Inside (r<R), E = 0. Outside (r>R), E = kQ/r^2. Surface (r=R), E = kQ/R^2.</p>

            <h3>Electrostatic Potential and Capacitance</h3>
            <p><strong>Potential (V):</strong> Work done per unit charge. V = W/q. Due to point charge: V = kq/r. Due to dipole: V = kp cosθ / r^2.
            <strong>Equipotential Surfaces:</strong> Surfaces where V is constant. Work done to move a charge on this surface is zero.
            <strong>Capacitance (C):</strong> Ability to store charge. C = Q/V. Unit: Farad (F).
            - <i>Parallel Plate Capacitor:</i> C = ε0 A / d. With dielectric of constant K: C' = K(ε0 A / d).
            - <i>Energy stored (U):</i> U = 1/2 CV^2 = 1/2 QV = Q^2 / 2C. Energy density u = 1/2 ε0 E^2.
            - <i>Combination:</i> Series (1/Ceq = 1/C1 + 1/C2, Q is same). Parallel (Ceq = C1 + C2, V is same).</p>
        `,
        points: [
            "Inside a hollow conducting sphere, the electric field is always zero, but the electrostatic potential is constant and equal to the value on its surface.",
            "When a dielectric slab is inserted into a capacitor connected to a battery, voltage remains constant, charge increases, and capacitance increases by a factor of K.",
            "When a dielectric slab is inserted into an isolated (disconnected) charged capacitor, charge remains constant, voltage decreases, and energy stored decreases.",
            "Two electric lines of force can never intersect because, at the point of intersection, there would be two directions of electric field, which is impossible.",
            "An electric dipole placed in a non-uniform electric field experiences both a net force and a net torque."
        ],
        flashcards: [
            { q: "What is the electric field inside a charged spherical conductor?", a: "Zero" },
            { q: "How is the capacitance of a parallel plate capacitor affected when a dielectric is introduced?", a: "It increases by a factor of the dielectric constant (K)" },
            { q: "What is the formula for torque on an electric dipole in a uniform electric field?", a: "τ = pE sinθ (or τ = p × E)" },
            { q: "What is the work done in moving a charge along an equipotential surface?", a: "Zero" },
            { q: "State Gauss's Law in electrostatics.", a: "Total electric flux through a closed surface = (1/ε0) × net charge enclosed" },
            { q: "What is the electric field intensity due to an infinite plane sheet of charge?", a: "E = σ / (2ε0)" },
            { q: "In a series combination of capacitors, which quantity remains the same across all capacitors?", a: "Charge (Q)" },
            { q: "What is the potential energy of a dipole aligned anti-parallel (180°) to an electric field?", a: "U = +pE (Unstable equilibrium)" },
            { q: "Does the electric field due to an infinite plane sheet of charge depend on the distance from it?", a: "No, it is independent of distance" },
            { q: "What is the SI unit of Electric Flux?", a: "N m^2 C^-1 or V m" }
        ]
    },
    "phy-c12-2": {
        title: "Current Electricity",
        notes: `
            <h3>Electric Current and Resistance</h3>
            <p><strong>Current (I):</strong> I = dq/dt = neA(v_d), where v_d is drift velocity. v_d = (eE/m)τ.
            <strong>Ohm's Law:</strong> V = IR. Resistance R = ρ(L/A). Resistivity ρ = m / (ne^2 τ).
            <strong>Temperature Dependence:</strong> For conductors, R_t = R_0(1 + αΔT). Resistance increases with temperature. For semiconductors/insulators, resistance decreases with temperature (α is negative).
            <strong>Color Coding of Resistors:</strong> BB ROY Great Britain Very Good Wife (0-9 for colors: Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White). Gold = ±5%, Silver = ±10% tolerance.</p>

            <h3>Cells, EMF, and Internal Resistance</h3>
            <p><strong>EMF (E) vs Terminal Voltage (V):</strong> When cell is discharging, V = E - Ir (r is internal resistance). When charging, V = E + Ir.
            <strong>Grouping of Cells:</strong> 
            - <i>Series:</i> E_eq = E1 + E2, r_eq = r1 + r2. 
            - <i>Parallel (identical cells):</i> E_eq = E, r_eq = r/m. Max current when external R = total internal resistance.</p>

            <h3>Kirchhoff's Laws</h3>
            <p>1. <strong>Junction Rule (KCL):</strong> ΣI = 0. Based on conservation of charge.
            2. <strong>Loop Rule (KVL):</strong> ΣV + ΣIR = 0 in a closed loop. Based on conservation of energy.</p>

            <h3>Measuring Instruments</h3>
            <p><strong>Wheatstone Bridge:</strong> Balanced condition: P/Q = R/S. Galvanometer current is zero. Most sensitive when all four resistances are of the same order.
            <strong>Meter Bridge:</strong> Works on Wheatstone principle. Unknown resistance R = S(l / (100-l)).
            <strong>Potentiometer:</strong> Null method device (draws no current). Measures true EMF. Principle: V ∝ l (potential drop is proportional to balancing length). Comparison of EMFs: E1/E2 = l1/l2. Internal resistance: r = R((l1/l2) - 1).</p>
        `,
        points: [
            "Drift velocity is of the order of 10^-4 m/s, yet current is established at the speed of light because the electric field propagates at light speed.",
            "Electrical power P = VI = I^2 R = V^2 / R. Commercial unit of energy is kWh (1 kWh = 3.6 × 10^6 J).",
            "Ammeter has low resistance and is connected in series. Ideal ammeter has zero resistance.",
            "Voltmeter has high resistance and is connected in parallel. Ideal voltmeter has infinite resistance.",
            "Potentiometer is preferred over a voltmeter because it measures potential difference without drawing any current from the circuit."
        ],
        flashcards: [
            { q: "What is the relationship between current density (J) and drift velocity (vd)?", a: "J = ne(vd)" },
            { q: "Which of Kirchhoff's Laws is based on the conservation of energy?", a: "Kirchhoff's Voltage Law (Loop Rule)" },
            { q: "How does the resistivity of a semiconductor change with an increase in temperature?", a: "It decreases" },
            { q: "What is the terminal voltage of a cell of EMF 'E' and internal resistance 'r' when drawing current 'I'?", a: "V = E - Ir" },
            { q: "Under what condition is a Wheatstone Bridge considered balanced?", a: "P/Q = R/S (No current through the galvanometer)" },
            { q: "Why is a potentiometer preferred over a voltmeter for measuring EMF?", a: "Because it does not draw any current from the cell (Null method)" },
            { q: "How is an ammeter connected in a circuit, and what should be its ideal resistance?", a: "Connected in series; Ideal resistance is zero" },
            { q: "What is the color code for a resistor with 47 × 10^2 Ω ± 5%?", a: "Yellow, Violet, Red, Gold" },
            { q: "What is the formula for electrical power in terms of Voltage and Resistance?", a: "P = V^2 / R" },
            { q: "When cells are connected in series, how do their internal resistances combine?", a: "r_eq = r1 + r2 + ..." }
        ]
    },
    "phy-c12-3": {
        title: "Magnetic Effects of Current & Magnetism",
        notes: `
            <h3>Moving Charges and Magnetic Field</h3>
            <p><strong>Biot-Savart Law:</strong> dB = (μ0/4π) * I(dl × r) / r^3. Direction given by Right Hand Thumb Rule.
            <strong>Applications:</strong>
            - Center of circular coil: B = μ0NI / 2R.
            - Axis of circular coil: B = μ0NIR^2 / 2(R^2 + x^2)^(3/2).
            - Straight infinite wire: B = μ0I / 2πd.
            <strong>Ampere's Circuital Law:</strong> ∮ B.dl = μ0 I_enclosed.
            - Long Solenoid: B = μ0 n I (where n = N/L, turns per unit length).
            - Toroid: B = μ0 n I.</p>

            <h3>Magnetic Force</h3>
            <p><strong>Force on Moving Charge:</strong> F = q(v × B) = qvB sinθ. 
            - If v || B, Force=0 (straight line path). 
            - If v ⊥ B, circular path (Radius r = mv/qB, Time period T = 2πm/qB, Frequency is independent of velocity/radius).
            - If v is at angle θ to B, helical path.
            <strong>Lorentz Force:</strong> Total force F = qE + q(v × B).
            <strong>Force on Current Carrying Conductor:</strong> F = I(L × B).
            <strong>Force between Parallel Wires:</strong> F/L = (μ0 I1 I2) / (2πd). Same direction currents attract, opposite repel.</p>

            <h3>Magnetism and Matter</h3>
            <p><strong>Earth's Magnetism:</strong> Characterized by Declination (angle between true north and magnetic north), Dip/Inclination (angle between total magnetic field and horizontal), and Horizontal component (B_H = B cosθ).
            <strong>Magnetic Properties:</strong>
            - <i>Diamagnetic:</i> Weakly repelled by magnets. Susceptibility (χ) is small & negative. Independent of temperature. (e.g., Water, Copper, Bismuth).
            - <i>Paramagnetic:</i> Weakly attracted. χ is small & positive. Follows Curie's Law (χ ∝ 1/T). (e.g., Aluminum, Oxygen).
            - <i>Ferromagnetic:</i> Strongly attracted. χ is large & positive. Domain theory applies. Above Curie temperature, it becomes paramagnetic. (e.g., Iron, Cobalt, Nickel).
            <strong>Hysteresis:</strong> Lagging of B behind H. Area of B-H loop gives energy loss per cycle. Soft iron (narrow loop) used for transformers; Steel (broad loop) for permanent magnets.</p>
        `,
        points: [
            "A moving charge produces both electric and magnetic fields, but a stationary charge produces only an electric field.",
            "Work done by a magnetic force on a moving charge is always zero because the force is always perpendicular to velocity. Kinetic energy remains constant.",
            "Cyclotron frequency is independent of the speed and radius of the particle's path. (f = qB / 2πm).",
            "A current-carrying circular loop behaves like a magnetic dipole with moment M = NIA.",
            "Magnetic monopoles do not exist. Gauss's law for magnetism states ∮ B.dA = 0."
        ],
        flashcards: [
            { q: "What is the magnetic field at the center of a circular current-carrying loop?", a: "B = μ0I / 2R" },
            { q: "What path does a charged particle take if it enters a magnetic field at an oblique angle?", a: "Helical path" },
            { q: "Do two parallel wires carrying current in the same direction attract or repel?", a: "Attract" },
            { q: "What does the area of a B-H hysteresis loop represent?", a: "Energy dissipated per cycle per unit volume" },
            { q: "What happens to a ferromagnetic substance when heated above its Curie temperature?", a: "It becomes paramagnetic" },
            { q: "What is the formula for the magnetic force on a current-carrying conductor?", a: "F = I(L × B)" },
            { q: "What is the work done by a magnetic field on a moving charge?", a: "Zero (since force is perpendicular to velocity)" },
            { q: "Which magnetic material has a negative magnetic susceptibility?", a: "Diamagnetic material" },
            { q: "State Ampere's Circuital Law.", a: "Line integral of B around a closed loop = μ0 × total enclosed current" },
            { q: "What is the magnetic field inside a long, tightly wound current-carrying solenoid?", a: "B = μ0 n I (where n is turns per unit length)" }
        ]
    },
    "phy-c12-4": {
        title: "Electromagnetic Induction and AC",
        notes: `
            <h3>Electromagnetic Induction (EMI)</h3>
            <p><strong>Magnetic Flux (ΦB):</strong> ΦB = B.A = BA cosθ.
            <strong>Faraday's Laws:</strong> 
            1. A changing magnetic flux induces an EMF. 
            2. Magnitude of induced EMF e = -N(dΦB/dt).
            <strong>Lenz's Law:</strong> The direction of induced current opposes the change in flux that caused it. It is a consequence of the Law of Conservation of Energy.
            <strong>Motional EMF:</strong> e = Bvl (for a conductor moving ⊥ to B). If a rod rotates in a B-field: e = 1/2 BωL^2.
            <strong>Inductance:</strong>
            - <i>Self-Induction (L):</i> e = -L(dI/dt). Energy stored in inductor U = 1/2 LI^2. L of a long solenoid = μ0 n^2 Al.
            - <i>Mutual Induction (M):</i> e2 = -M(dI1/dt). M depends on geometry, proximity, and medium.</p>

            <h3>Alternating Current (AC)</h3>
            <p><strong>AC Values:</strong> I = I0 sin(ωt). RMS current I_rms = I0/√2. Mean current for half cycle = 2I0/π.
            <strong>AC Circuits:</strong>
            - <i>Pure R:</i> V and I are in phase.
            - <i>Pure L:</i> V leads I by 90°. Inductive reactance XL = ωL.
            - <i>Pure C:</i> I leads V by 90°. Capacitive reactance XC = 1/ωC.
            <strong>Series LCR Circuit:</strong> Impedance Z = √[R^2 + (XL - XC)^2]. Phase angle tanφ = (XL - XC)/R.
            <strong>Resonance:</strong> Occurs when XL = XC. Resonant frequency f_r = 1 / (2π√LC). Impedance is minimum (Z=R), current is maximum. Quality factor Q = (1/R)√(L/C).
            <strong>Power in AC:</strong> P_avg = V_rms I_rms cosφ. (cosφ is the Power Factor = R/Z). In pure L or C, cosφ=0 (Wattless current).
            <strong>Transformers:</strong> Works on mutual induction. (Vs/Vp) = (Ns/Np) = (Ip/Is). Step-up increases voltage, decreases current. Core is laminated to reduce eddy current losses.</p>
        `,
        points: [
            "Eddy currents are induced circulating currents in solid metal blocks exposed to changing magnetic fields. They cause heating (used in induction furnaces) and damping (magnetic braking).",
            "Choke coil has high inductance and low resistance. It reduces AC without significant power loss (since cosφ ≈ 0).",
            "At resonance, an LCR circuit behaves as a purely resistive circuit, and the voltage across L and C are equal and opposite, cancelling each other out.",
            "DC cannot pass through a capacitor (XC = ∞ for f=0) but flows easily through an inductor.",
            "In a step-down transformer, the secondary coil has thicker wire to handle higher current."
        ],
        flashcards: [
            { q: "What principle does Lenz's Law demonstrate?", a: "Conservation of Energy" },
            { q: "What is the formula for the energy stored in an inductor?", a: "U = 1/2 L I^2" },
            { q: "What is the condition for resonance in a series LCR circuit?", a: "Inductive Reactance = Capacitive Reactance (XL = XC)" },
            { q: "What is the value of the power factor for a purely inductive or capacitive circuit?", a: "Zero (cos 90° = 0)" },
            { q: "Why are the cores of transformers laminated?", a: "To minimize energy losses due to eddy currents" },
            { q: "What is the relationship between RMS and peak values of AC?", a: "V_rms = V0 / √2" },
            { q: "In a purely capacitive AC circuit, does voltage lead or lag the current?", a: "Voltage lags current by 90 degrees" },
            { q: "What is Motional EMF?", a: "EMF induced across a conductor moving through a magnetic field (e = Bvl)" },
            { q: "What is the principle behind the working of a transformer?", a: "Mutual Induction" },
            { q: "What happens to the impedance of an LCR circuit at resonance?", a: "It is minimum and equal to the Resistance (Z = R)" }
        ]
    },
    "phy-c12-5": {
        title: "Electromagnetic Waves",
        notes: `
            <h3>Displacement Current and Maxwell's Equations</h3>
            <p><strong>Displacement Current (Id):</strong> Introduced by Maxwell to make Ampere's law logically consistent for changing electric fields (e.g., between capacitor plates). Id = ε0 (dΦE/dt). Total current I = Ic + Id.
            <strong>Maxwell's Equations:</strong> Combine Gauss's law for Electricity, Gauss's law for Magnetism, Faraday's Law, and Ampere-Maxwell Law. They theoretically predicted EM waves.</p>

            <h3>Properties of EM Waves</h3>
            <p>EM waves are self-sustaining oscillations of E and B fields.
            - They are <strong>transverse</strong> in nature. E and B are mutually perpendicular to each other and to the direction of propagation (Direction = E × B).
            - The ratio of magnitudes E0/B0 = c (speed of light).
            - Speed in vacuum: c = 1 / √(μ0 ε0) = 3 × 10^8 m/s. Speed in medium: v = 1 / √(μ ε). Refractive index n = c/v = √(μr εr).
            - Energy is shared equally between electric and magnetic fields. Average energy density u = 1/2 ε0 E0^2 = 1/2 (B0^2/μ0).
            - Momentum p = U/c (where U is energy). Radiation pressure P = I/c (for complete absorption), P = 2I/c (for complete reflection).</p>

            <h3>Electromagnetic Spectrum</h3>
            <p>Order of decreasing wavelength (increasing frequency and energy):
            1. <strong>Radio waves:</strong> Produced by oscillating circuits. Used in TV/Radio communication.
            2. <strong>Microwaves:</strong> Produced by klystrons/magnetrons. Used in Radar, Microwave ovens (frequency matches water molecule resonance).
            3. <strong>Infrared (IR):</strong> Heat waves from hot bodies. Used in night vision, TV remotes, greenhouse effect.
            4. <strong>Visible light:</strong> 400 nm to 700 nm. Detected by human eye.
            5. <strong>Ultraviolet (UV):</strong> Produced by inner shell electron transitions. Absorbed by ozone layer. Causes tanning, kills bacteria (LASIK eye surgery).
            6. <strong>X-Rays:</strong> Produced by sudden deceleration of fast electrons (Coolidge tube). Used in medical imaging, crystallography.
            7. <strong>Gamma Rays:</strong> Nuclear origin (radioactive decay). Highest penetrating power. Used in cancer treatment.</p>
        `,
        points: [
            "The direction of propagation of an EM wave is given by the cross product of the Electric and Magnetic field vectors (E × B).",
            "Displacement current exists only when the electric field (or electric flux) is changing with time.",
            "Ozone layer in the stratosphere protects the Earth from harmful high-energy Ultraviolet (UV) radiation.",
            "Infrared waves are called 'heat waves' because they induce resonance in the vibrational frequencies of water, CO2, and NH3 molecules, heating up the material.",
            "The amplitudes of Electric and Magnetic fields in an EM wave are related by E0 = cB0, meaning the E-field value is significantly larger numerically than the B-field in SI units."
        ],
        flashcards: [
            { q: "What generates an electromagnetic wave?", a: "Accelerating (or oscillating) charges" },
            { q: "What is the relation between the speed of light (c), Electric field (E0), and Magnetic field (B0)?", a: "c = E0 / B0" },
            { q: "Which physical quantity is given by ε0 (dΦE/dt)?", a: "Displacement Current" },
            { q: "Which part of the EM spectrum is used in Radar systems?", a: "Microwaves" },
            { q: "What gives the direction of propagation of an EM wave?", a: "The vector cross product E × B" },
            { q: "Which EM waves have the highest frequency and penetrating power?", a: "Gamma Rays" },
            { q: "Are Electromagnetic waves transverse or longitudinal?", a: "Transverse" },
            { q: "What is the formula for the speed of EM waves in a vacuum using permittivity and permeability?", a: "c = 1 / √(μ0ε0)" },
            { q: "Which EM radiation is primarily responsible for the greenhouse effect on Earth?", a: "Infrared radiation" },
            { q: "How is energy distributed between the electric and magnetic fields in an EM wave?", a: "Equally distributed" }
        ]
    },
    "phy-c12-6": {
        title: "Optics",
        notes: `
            <h3>Ray Optics and Optical Instruments</h3>
            <p><strong>Reflection:</strong> Angle of incidence = Angle of reflection. Spherical Mirrors: Mirror formula: 1/f = 1/v + 1/u. Magnification m = -v/u = h'/h. 
            <strong>Refraction:</strong> Bending of light. Snell's Law: n1 sin(i) = n2 sin(r). Refractive index n = c/v. 
            - <i>Apparent depth:</i> h' = h / n_relative.
            - <i>Total Internal Reflection (TIR):</i> Occurs when light travels from denser to rarer medium and angle of incidence > critical angle (sin C = 1/n). Applications: Optical fibers, mirages, diamond sparkling.
            <strong>Lenses:</strong> Lens maker's formula: 1/f = (n - 1)(1/R1 - 1/R2). Lens formula: 1/f = 1/v - 1/u. Power P = 1/f (in meters). Lenses in contact: P_eq = P1 + P2.
            <strong>Prism:</strong> Refractive index n = sin((A+δm)/2) / sin(A/2), where A is prism angle and δm is minimum deviation.
            <strong>Optical Instruments:</strong> 
            - <i>Microscope:</i> Magnifying power M = L/fo * D/fe (for normal adjustment).
            - <i>Telescope:</i> M = fo/fe. Resolving power of microscope = 2n sinθ / 1.22λ. Resolving power of telescope = D / 1.22λ.</p>

            <h3>Wave Optics</h3>
            <p><strong>Huygens' Principle:</strong> Every point on a primary wavefront acts as a source of secondary spherical wavelets. Wavefronts are perpendicular to rays.
            <strong>Interference (YDSE):</strong> Superposition of coherent waves. 
            - <i>Constructive interference (Bright fringe):</i> Path diff Δx = nλ. 
            - <i>Destructive interference (Dark fringe):</i> Path diff Δx = (2n-1)λ/2. 
            - <i>Fringe width:</i> β = λD/d. (If apparatus is in water, λ decreases, β decreases).
            <strong>Diffraction:</strong> Bending of light around corners of obstacles comparable to wavelength. Single slit diffraction: Central maximum is twice as wide as secondary maxima. Angular width of central maximum = 2λ/a.
            <strong>Polarization:</strong> Restricting light vibrations to a single plane. Unpolarized light through a polarizer becomes polarized with half intensity (I = I0/2). 
            - <i>Malus's Law:</i> I = I0 cos^2(θ). 
            - <i>Brewster's Law:</i> Polarization by reflection. tan(θp) = n (reflected and refracted rays are perpendicular).</p>
        `,
        points: [
            "Convex mirrors always form virtual, erect, and diminished images, regardless of object position. Used as rear-view mirrors.",
            "Myopia (Short-sightedness) is corrected with a Concave lens. Hypermetropia (Long-sightedness) is corrected with a Convex lens.",
            "In a prism, minimum deviation occurs when the angle of incidence equals the angle of emergence, and the ray inside the prism is parallel to the base.",
            "Two independent light sources (like two bulbs) can never be coherent, hence they cannot produce a sustained interference pattern.",
            "The resolving power of an optical instrument increases with the diameter of the objective lens and decreases with the wavelength of light used."
        ],
        flashcards: [
            { q: "What is the condition for Total Internal Reflection (TIR)?", a: "Light must travel from denser to rarer medium and angle of incidence > critical angle" },
            { q: "What happens to the focal length of a convex lens if it is immersed in water?", a: "It increases" },
            { q: "What is the formula for the fringe width in Young's Double Slit Experiment?", a: "β = λD / d" },
            { q: "Which law relates the polarizing angle and the refractive index?", a: "Brewster's Law (tan θp = n)" },
            { q: "What type of lens is used to correct myopia?", a: "Concave lens" },
            { q: "What is the relation between the intensity of transmitted light and the angle between polarizer and analyzer?", a: "Malus's Law: I = I_max * cos^2(θ)" },
            { q: "In a single slit diffraction pattern, how wide is the central maximum compared to the secondary maxima?", a: "Twice as wide" },
            { q: "What happens to the fringe width in YDSE if the distance between the slits and the screen (D) is doubled?", a: "Fringe width doubles" },
            { q: "What optical phenomenon causes the blue color of the sky?", a: "Scattering of light (Rayleigh scattering)" },
            { q: "If two lenses of power +5D and -2D are placed in contact, what is the focal length of the combination?", a: "+33.3 cm (P_net = +3D)" }
        ]
    },
    "phy-c12-7": {
        title: "Dual Nature of Matter and Radiation",
        notes: `
            <h3>Photoelectric Effect</h3>
            <p>Emission of electrons from a metal surface when light of suitable frequency (above threshold frequency ν0) is incident on it. 
            <strong>Key Observations:</strong>
            1. Instantaneous process.
            2. Photoelectric current is directly proportional to the Intensity of incident light (assuming ν > ν0).
            3. Maximum Kinetic Energy (K_max) of photoelectrons depends linearly on the Frequency of light, NOT on intensity.
            4. <i>Stopping Potential (V0):</i> Minimum negative (retarding) potential applied to the anode to stop even the fastest photoelectrons. K_max = eV0.
            <strong>Einstein's Photoelectric Equation:</strong> hν = Φ + K_max. Or K_max = hc/λ - Φ. (Φ = hν0 is the work function). This proved the particle nature of light (photons).</p>

            <h3>Matter Waves (de Broglie Hypothesis)</h3>
            <p>Moving material particles exhibit wave-like properties.
            <strong>de Broglie Wavelength:</strong> λ = h/p = h / (mv) = h / √(2mK) = h / √(2mqV).
            - <i>For an electron:</i> λ = 12.27 / √V Å (where V is accelerating potential in Volts).
            <strong>Davisson-Germer Experiment:</strong> Confirmed the wave nature of electrons by observing electron diffraction from a nickel crystal.</p>
        `,
        points: [
            "A photon has zero rest mass, but it has momentum p = E/c = h/λ.",
            "Work function (Φ) depends only on the nature of the material and its surface conditions.",
            "If the intensity of light is doubled (keeping frequency same), the number of photoelectrons emitted doubles, but their maximum kinetic energy remains unchanged.",
            "If the frequency of incident light is increased, the stopping potential becomes more negative (increases in magnitude).",
            "Heavier particles have a shorter de Broglie wavelength compared to lighter particles moving at the same speed."
        ],
        flashcards: [
            { q: "What is the relation between stopping potential (V0) and maximum kinetic energy (K_max)?", a: "K_max = eV0" },
            { q: "State Einstein's Photoelectric Equation.", a: "hν = Φ + K_max (or Energy of photon = Work function + Max KE)" },
            { q: "Does the maximum kinetic energy of photoelectrons depend on the intensity of light?", a: "No, it depends only on frequency" },
            { q: "What is the de Broglie wavelength formula for a particle of mass m and kinetic energy K?", a: "λ = h / √(2mK)" },
            { q: "What did the Davisson-Germer experiment prove?", a: "The wave nature of electrons (matter waves)" },
            { q: "What is the threshold frequency?", a: "The minimum frequency of incident light required to cause photoelectric emission" },
            { q: "What is the momentum of a photon with wavelength λ?", a: "p = h / λ" },
            { q: "How does the stopping potential change if the frequency of incident light is increased?", a: "Its magnitude increases (becomes more negative)" },
            { q: "What is the rest mass of a photon?", a: "Zero" },
            { q: "If an electron and a proton have the same kinetic energy, which has the longer de Broglie wavelength?", a: "The electron (since it has smaller mass)" }
        ]
    },
    "phy-c12-8": {
        title: "Atoms and Nuclei",
        notes: `
            <h3>Atomic Structure</h3>
            <p><strong>Alpha Scattering Experiment (Rutherford):</strong> Most α-particles passed straight through, a few deflected, 1 in 8000 bounced back. Concluded: Atom has a small, dense, positively charged nucleus. Size of nucleus ~ 10^-15 m; atom ~ 10^-10 m. Distance of closest approach gives an estimate of nuclear size.
            <strong>Bohr's Model (Hydrogen-like atoms):</strong>
            1. Electrons revolve in stable circular orbits without radiating energy.
            2. <i>Quantization condition:</i> Angular momentum mvr = nh / 2π.
            3. <i>Frequency condition:</i> hν = E_i - E_f.
            <strong>Radius and Energy:</strong> Radius r_n = 0.529 (n^2/Z) Å. Energy E_n = -13.6 (Z^2/n^2) eV. Negative sign implies the electron is bound to the nucleus. Kinetic Energy = -Total Energy. Potential Energy = 2 × Total Energy.
            <strong>Spectral Series of Hydrogen:</strong> Lyman (n_f=1, UV), Balmer (n_f=2, Visible), Paschen (n_f=3, IR), Brackett (n_f=4, IR), Pfund (n_f=5, IR). Rydberg formula: 1/λ = R (1/n_f^2 - 1/n_i^2).</p>

            <h3>Nuclei and Radioactivity</h3>
            <p><strong>Nucleus Properties:</strong> Isotopes (same Z, different A), Isobars (same A, different Z), Isotones (same number of neutrons). Radius of nucleus R = R0 A^(1/3), where R0 ≈ 1.2 fm. Nuclear density is constant (~10^17 kg/m^3), independent of mass number A.
            <strong>Mass Defect and Binding Energy:</strong> Mass of nucleus is less than sum of masses of nucleons. Δm = [Z m_p + (A-Z) m_n] - M. Binding Energy BE = Δm c^2. BE per nucleon curve peaks at Iron (Fe-56), indicating maximum stability.
            <strong>Radioactivity:</strong> Spontaneous emission of radiation.
            - <i>Alpha decay:</i> Emits He nucleus (4_2He). A decreases by 4, Z by 2.
            - <i>Beta minus decay:</i> Neutron converts to proton + electron + antineutrino. Z increases by 1, A unchanged.
            - <i>Gamma decay:</i> Nucleus transitions from excited to ground state, emitting high-energy photons.
            <strong>Decay Law:</strong> N = N0 e^(-λt). Activity A = dN/dt = λN. Half-life T_1/2 = ln(2)/λ = 0.693/λ. Mean life τ = 1/λ.
            <strong>Nuclear Reactions:</strong> Fission (heavy nucleus splits, e.g., U-235 in reactors) and Fusion (light nuclei combine, e.g., in Sun). Both release energy because final BE/nucleon is greater than initial.</p>
        `,
        points: [
            "In Bohr's model, speed of electron in the nth orbit is proportional to 1/n. (v_n = c/137 * Z/n).",
            "The longest wavelength in the Balmer series corresponds to the transition from n=3 to n=2. The shortest (series limit) is from n=∞ to n=2.",
            "Nuclear forces are the strongest forces in nature, but they are short-ranged (~fm), charge-independent, and non-central.",
            "1 Atomic Mass Unit (amu or u) = 1.66 × 10^-27 kg. Energy equivalent of 1 amu = 931.5 MeV.",
            "In a nuclear reactor, moderators (like heavy water or graphite) are used to slow down fast neutrons to sustain the chain reaction."
        ],
        flashcards: [
            { q: "What is Bohr's quantization condition for angular momentum?", a: "L = mvr = nh / 2π" },
            { q: "What is the energy of the ground state of a hydrogen atom?", a: "-13.6 eV" },
            { q: "Which spectral series of hydrogen lies entirely in the visible region?", a: "Balmer series" },
            { q: "What is the relation between the radius of a nucleus (R) and its mass number (A)?", a: "R = R0 A^(1/3)" },
            { q: "Which element has the highest binding energy per nucleon?", a: "Iron (Fe-56)" },
            { q: "What happens to the atomic number (Z) and mass number (A) during beta-minus decay?", a: "Z increases by 1, A remains unchanged" },
            { q: "What is the relationship between half-life (T1/2) and decay constant (λ)?", a: "T1/2 = ln(2) / λ ≈ 0.693 / λ" },
            { q: "What is the ratio of nuclear density of an atom with A=16 to an atom with A=64?", a: "1:1 (Nuclear density is independent of A)" },
            { q: "In Bohr's model, what is the relation between Kinetic Energy and Total Energy?", a: "Kinetic Energy = - (Total Energy)" },
            { q: "What is the function of a moderator in a nuclear reactor?", a: "To slow down fast neutrons" }
        ]
    },
    "phy-c12-9": {
        title: "Electronic Devices",
        notes: `
            <h3>Semiconductors</h3>
            <p><strong>Energy Bands:</strong> Valence Band (VB) and Conduction Band (CB). Forbidden Energy Gap (Eg): >3 eV for insulators, ~1 eV for semiconductors (Si=1.1eV, Ge=0.7eV), 0 for metals.
            <strong>Intrinsic Semiconductors:</strong> Pure semiconductors (Si, Ge). Number of electrons (ne) = Number of holes (nh).
            <strong>Extrinsic Semiconductors:</strong> Doped to increase conductivity.
            - <i>N-type:</i> Doped with pentavalent impurities (P, As, Sb). Electrons are majority carriers (ne >> nh). Donor energy level lies just below CB.
            - <i>P-type:</i> Doped with trivalent impurities (B, Al, In). Holes are majority carriers (nh >> ne). Acceptor energy level lies just above VB.</p>

            <h3>P-N Junction and Diodes</h3>
            <p><strong>P-N Junction:</strong> Formation creates a depletion region (devoid of mobile charge carriers) and a barrier potential.
            - <i>Forward Bias:</i> P to +ve, N to -ve. Depletion width decreases, barrier height reduces, current flows easily (mA).
            - <i>Reverse Bias:</i> P to -ve, N to +ve. Depletion width increases, no current flows (except tiny leakage current in μA due to minority carriers).
            <strong>Rectifiers:</strong> Convert AC to DC. Half-wave rectifier efficiency ~40.6%. Full-wave rectifier (using center-tap or bridge) efficiency ~81.2%. Output frequency of full-wave is 2× input AC frequency.
            <strong>Special Diodes:</strong>
            - <i>Zener Diode:</i> Heavily doped, operates in reverse breakdown region. Used as a voltage regulator.
            - <i>Photodiode:</i> Operates in reverse bias. Used to detect light intensity.
            - <i>Light Emitting Diode (LED):</i> Operates in forward bias. Emits light due to recombination of electrons and holes.
            - <i>Solar Cell:</i> Generates EMF when light falls on it. No external bias applied.</p>

            <h3>Logic Gates</h3>
            <p>Digital circuits based on Boolean algebra.
            - <strong>NOT Gate:</strong> Inverter. Y = A'.
            - <strong>OR Gate:</strong> Addition. Y = A + B. High if ANY input is high.
            - <strong>AND Gate:</strong> Multiplication. Y = A . B. High only if ALL inputs are high.
            - <strong>NOR Gate:</strong> Universal gate. Y = (A + B)'.
            - <strong>NAND Gate:</strong> Universal gate. Y = (A . B)'.</p>
        `,
        points: [
            "At absolute zero (0 K), an intrinsic semiconductor behaves as a perfect insulator because the conduction band is completely empty.",
            "Doping a semiconductor keeps it electrically neutral. An n-type semiconductor is NOT negatively charged; it just has negative charge carriers.",
            "In a full-wave rectifier, a filter circuit (usually a capacitor in parallel) is required to remove the AC ripples and provide steady DC.",
            "Zener breakdown occurs in highly doped diodes due to a strong electric field across the narrow depletion region, breaking covalent bonds.",
            "NAND and NOR gates are called 'Universal Gates' because any basic logic gate (AND, OR, NOT) can be constructed using only NAND or only NOR gates."
        ],
        flashcards: [
            { q: "What are the majority charge carriers in a p-type semiconductor?", a: "Holes" },
            { q: "What happens to the width of the depletion region when a p-n junction is forward biased?", a: "It decreases" },
            { q: "Which diode is specifically designed to operate in the reverse breakdown region?", a: "Zener Diode" },
            { q: "What is the primary function of a Zener diode in an electronic circuit?", a: "Voltage regulation" },
            { q: "What is the output frequency of a full-wave rectifier if the input AC frequency is 50 Hz?", a: "100 Hz" },
            { q: "Which two logic gates are known as Universal Gates?", a: "NAND and NOR gates" },
            { q: "What type of impurity is added to Silicon to make an n-type semiconductor?", a: "Pentavalent impurity (e.g., Phosphorus, Arsenic)" },
            { q: "At absolute zero temperature, how does an intrinsic semiconductor behave?", a: "As a perfect insulator" },
            { q: "What is the boolean expression for a NOR gate?", a: "Y = (A + B)'" },
            { q: "In which biasing condition does a Photodiode normally operate?", a: "Reverse Bias" }
        ]
    }
});
