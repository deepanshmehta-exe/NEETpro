const syllabusData = {
    biology: {
        title: "Biology (Botany + Zoology)",
        class11: [
            { id: "bio-c11-1", title: "Diversity of Living Organisms", hasContent: true },
            { id: "bio-c11-2", title: "Structural Organisation in Animals and Plants", hasContent: true },
            { id: "bio-c11-3", title: "Cell Structure and Function", hasContent: true },
            { id: "bio-c11-4", title: "Plant Physiology", hasContent: true },
            { id: "bio-c11-5", title: "Human Physiology", hasContent: true }
        ],
        class12: [
            { id: "bio-c12-1", title: "Reproduction", hasContent: true },
            { id: "bio-c12-2", title: "Genetics and Evolution", hasContent: true },
            { id: "bio-c12-3", title: "Biology and Human Welfare", hasContent: true },
            { id: "bio-c12-4", title: "Biotechnology and Its Applications", hasContent: true },
            { id: "bio-c12-5", title: "Ecology and Environment", hasContent: true }
        ]
    },
    physics: {
        title: "Physics",
        class11: [
            { id: "phy-c11-1", title: "Physical World and Measurement", hasContent: true },
            { id: "phy-c11-2", title: "Kinematics", hasContent: true },
            { id: "phy-c11-3", title: "Laws of Motion", hasContent: true },
            { id: "phy-c11-4", title: "Work, Energy and Power", hasContent: true },
            { id: "phy-c11-5", title: "Motion of System of Particles & Rigid Body", hasContent: true },
            { id: "phy-c11-6", title: "Gravitation", hasContent: true },
            { id: "phy-c11-7", title: "Properties of Bulk Matter", hasContent: true },
            { id: "phy-c11-8", title: "Thermodynamics", hasContent: true },
            { id: "phy-c11-9", title: "Oscillations and Waves", hasContent: true }
        ],
        class12: [
            { id: "phy-c12-1", title: "Electrostatics", hasContent: true },
            { id: "phy-c12-2", title: "Current Electricity", hasContent: true },
            { id: "phy-c12-3", title: "Magnetic Effects of Current & Magnetism", hasContent: true },
            { id: "phy-c12-4", title: "Electromagnetic Induction and AC", hasContent: true },
            { id: "phy-c12-5", title: "Electromagnetic Waves", hasContent: true },
            { id: "phy-c12-6", title: "Optics", hasContent: true },
            { id: "phy-c12-7", title: "Dual Nature of Matter and Radiation", hasContent: true },
            { id: "phy-c12-8", title: "Atoms and Nuclei", hasContent: true },
            { id: "phy-c12-9", title: "Electronic Devices", hasContent: true }
        ]
    },
    chemistry: {
        title: "Chemistry",
        class11: [
            { id: "che-c11-1", title: "Some Basic Concepts of Chemistry", hasContent: true },
            { id: "che-c11-2", title: "Structure of Atom", hasContent: true },
            { id: "che-c11-3", title: "Classification of Elements", hasContent: true },
            { id: "che-c11-4", title: "Chemical Bonding", hasContent: true },
            { id: "che-c11-5", title: "States of Matter", hasContent: true },
            { id: "che-c11-6", title: "Thermodynamics", hasContent: true },
            { id: "che-c11-7", title: "Equilibrium", hasContent: true },
            { id: "che-c11-8", title: "Redox Reactions", hasContent: true },
            { id: "che-c11-9", title: "Organic Chemistry (Basics)", hasContent: true },
            { id: "che-c11-10", title: "Hydrocarbons", hasContent: true }
        ],
        class12: [
            { id: "che-c12-1", title: "Solid State", hasContent: true },
            { id: "che-c12-2", title: "Solutions", hasContent: true },
            { id: "che-c12-3", title: "Electrochemistry", hasContent: true },
            { id: "che-c12-4", title: "Chemical Kinetics", hasContent: true },
            { id: "che-c12-5", title: "Surface Chemistry", hasContent: true },
            { id: "che-c12-6", title: "p-Block & d/f-Block Elements", hasContent: true },
            { id: "che-c12-7", title: "Coordination Compounds", hasContent: true },
            { id: "che-c12-8", title: "Haloalkanes and Haloarenes", hasContent: true },
            { id: "che-c12-9", title: "Alcohols, Phenols and Ethers", hasContent: true },
            { id: "che-c12-10", title: "Aldehydes, Ketones and Carboxylic Acids", hasContent: true },
            { id: "che-c12-11", title: "Amines", hasContent: true },
            { id: "che-c12-12", title: "Biomolecules", hasContent: true },
            { id: "che-c12-13", title: "Polymers", hasContent: true },
            { id: "che-c12-14", title: "Chemistry in Everyday Life", hasContent: true }
        ]
    }
};

window.chapterContent = window.chapterContent || {};
Object.assign(window.chapterContent, {
    "bio-c11-3": {
        title: "Cell Structure and Function",
        notes: `
            <h3>What is a Cell?</h3>
            <p>Unicellular organisms are capable of independent existence and performing the essential functions of life. Anything less than a complete structure of a cell does not ensure independent living. Hence, cell is the fundamental structural and functional unit of all living organisms.</p>
            <h3>Prokaryotic Cells</h3>
            <p>The prokaryotic cells are represented by bacteria, blue-green algae, mycoplasma and PPLO. They are generally smaller and multiply more rapidly than the eukaryotic cells. They may vary greatly in shape and size. The four basic shapes of bacteria are bacillus (rod like), coccus (spherical), vibrio (comma shaped) and spirillum (spiral).</p>
            <h3>Eukaryotic Cells</h3>
            <p>The eukaryotes include all the protists, plants, animals and fungi. In eukaryotic cells there is an extensive compartmentalisation of cytoplasm through the presence of membrane bound organelles. Eukaryotic cells possess an organised nucleus with a nuclear envelope.</p>
            <h3>Endomembrane System</h3>
            <p>While each of the membranous organelles is distinct in terms of its structure and function, many of these are considered together as an endomembrane system because their functions are coordinated. The endomembrane system include endoplasmic reticulum (ER), golgi complex, lysosomes and vacuoles.</p>
        `,
        points: [
            "Anton Von Leeuwenhoek first saw and described a live cell.",
            "Robert Brown later discovered the nucleus.",
            "Schleiden and Schwann formulated the cell theory.",
            "Rudolf Virchow explained that cells divided and new cells are formed from pre-existing cells (Omnis cellula-e cellula).",
            "Ribosomes are non-membrane bound organelles found in all cells - both eukaryotic as well as prokaryotic.",
            "Fluid mosaic model of cell membrane was proposed by Singer and Nicolson (1972)."
        ],
        flashcards: [
            { q: "Who formulated the Cell Theory?", a: "Matthias Schleiden and Theodore Schwann" },
            { q: "What does 'Omnis cellula-e cellula' mean?", a: "New cells arise from pre-existing cells (stated by Rudolf Virchow)" },
            { q: "Name a non-membrane bound organelle found in both prokaryotes and eukaryotes.", a: "Ribosome" },
            { q: "What is the primary component of fungal cell wall?", a: "Chitin" },
            { q: "Which model of plasma membrane is widely accepted?", a: "Fluid Mosaic Model (Singer & Nicolson)" }
        ]
    },
    "phy-c11-2": {
        title: "Kinematics",
        notes: `
            <h3>Motion in a Straight Line</h3>
            <p>Motion is change in position of an object with time. In order to specify position, we need to use a reference point and a set of axes.</p>
            <h3>Path Length vs Displacement</h3>
            <p>Path length is the actual distance traversed by the object in a given time, whereas displacement is the change in position of the object.</p>
            <h3>Average Velocity and Average Speed</h3>
            <p>Average velocity is defined as the change in position or displacement divided by the time intervals in which the displacement occurs. Average speed is defined as the total path length travelled divided by the total time interval during which the motion has taken place.</p>
            <h3>Kinematic Equations for Uniformly Accelerated Motion</h3>
            <p>v = v0 + at</p>
            <p>x = v0t + 1/2 at^2</p>
            <p>v^2 = v0^2 + 2ax</p>
        `,
        points: [
            "Displacement can be zero, positive, or negative.",
            "Distance is always strictly positive or zero.",
            "Average speed is always greater than or equal to the magnitude of average velocity.",
            "Slope of x-t graph gives velocity.",
            "Slope of v-t graph gives acceleration.",
            "Area under v-t graph gives displacement."
        ],
        flashcards: [
            { q: "What is the SI unit of acceleration?", a: "m/s^2" },
            { q: "If a particle returns to its starting point, what is its displacement?", a: "Zero" },
            { q: "What does the slope of a position-time graph represent?", a: "Velocity" },
            { q: "What does the area under a velocity-time graph represent?", a: "Displacement" },
            { q: "State the equation of motion relating velocity, acceleration, and distance.", a: "v^2 = u^2 + 2as" }
        ]
    },
    "che-c11-4": {
        title: "Chemical Bonding",
        notes: `
            <h3>Kossel-Lewis Approach to Chemical Bonding</h3>
            <p>In order to explain the formation of chemical bond in terms of electrons, a number of attempts were made, but it was only in 1916 when Kossel and Lewis succeeded independently in giving a satisfactory explanation. They were the first to provide some logical explanation of valence which was based on the inertness of noble gases.</p>
            <h3>Octet Rule</h3>
            <p>Atoms can combine either by transfer of valence electrons from one atom to another (gaining or losing) or by sharing of valence electrons in order to have an octet in their valence shells. This is known as octet rule.</p>
            <h3>VSEPR Theory</h3>
            <p>Valence Shell Electron Pair Repulsion (VSEPR) theory provides a simple procedure to predict the shapes of covalent molecules.</p>
            <h3>Hybridisation</h3>
            <p>The process of intermixing of the orbitals of slightly different energies so as to redistribute their energies, resulting in the formation of new set of orbitals of equivalent energies and shape. For example when one 2s and three 2p-orbitals of carbon hybridise, there is the formation of four new sp3 hybrid orbitals.</p>
        `,
        points: [
            "Ionic bond is formed by complete transfer of electrons.",
            "Covalent bond is formed by mutual sharing of electrons.",
            "Sigma bonds are stronger than pi bonds.",
            "sp3 hybridisation results in a tetrahedral shape.",
            "sp2 hybridisation results in a trigonal planar shape.",
            "sp hybridisation results in a linear shape."
        ],
        flashcards: [
            { q: "What is the condition for an atom to follow the Octet Rule?", a: "It must have 8 electrons in its outermost valence shell." },
            { q: "Which theory predicts the shape of covalent molecules based on electron pair repulsion?", a: "VSEPR Theory" },
            { q: "What is the bond angle in a regular tetrahedral molecule (sp3)?", a: "109.5 degrees" },
            { q: "What type of bond is formed by the lateral (sideways) overlap of atomic orbitals?", a: "Pi (π) bond" },
            { q: "Which hybridisation is found in the Carbon atom of Methane (CH4)?", a: "sp3" }
        ]
    }
});
