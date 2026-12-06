// Content shared by every page (home, /projects, /3d-view) and every style
// (minimal, terminal, retro, 3D). Edit the projects here, nowhere else.
//
// Project fields:
//   id        short name, also used for anchors
//   title     card title
//   tagline   one short line (terminal listing)
//   summary   overview shown on the card
//   desc      full description ("Read more", terminal more_info, retro window)
//   tags      technologies
//   link      relative to the site root (e.g. '3d-view/') or a full URL
//   linkLabel text of the card's link
//   image     relative to the site root: a 1280x720 (16:9) picture, or the placeholder
//   date      when the project started (YYYY-MM-DD): "The most recent" order
//   cool      position in "The coolest" order (1 = coolest)
//   featured  shown on the home page too
window.SiteContent = {
    // true: the "Featured" label on the cards of /projects marks the projects shown on Home.
    // false: no label (Home still shows the projects with featured: true)
    showFeaturedLabel: false,

    // Typewriter lines (home header, terminal, retro welcome, 3D LED board)
    phrases: [
        'Tech Enthusiast',
        'Bachelor Graduate',
        'Problem Solver',
        'Linux Enthusiast',
        'Continuous Learner',
        'Building Digital Solutions'
    ],

    projects: [
        {
            id: '3d-view',
            title: '3D Neon Street',
            tagline: 'This portfolio as an interactive 3D street',
            summary: 'This portfolio as a neon street corner you can explore in the browser. Every shop, box and window opens a part of it: drinks for the projects, books for the degrees, a letter box for the contacts.',
            desc: 'A 3D version of this portfolio, built from scratch. The street corner was modelled in Blender with its lighting baked into a single texture, then exported as one glTF file and rendered with Three.js. Each object is interactive: the vending machine drops one drink per project, the book cart holds one book per degree, the chalkboard writes the skills, the balcony door opens to hand over the CV, the post box gives out one letter per contact, and an LED board scrolls the introduction. The content is read from the home page, so nothing is written twice.',
            tags: ['Three.js', 'Blender', 'WebGL', 'JavaScript'],
            link: '3d-view/',
            linkLabel: 'Open the 3D view',
            image: 'assets/projects/3d-view.webp',
            date: '2026-10-10',
            cool: 1,
            featured: true
        },
        {
            id: 'anomaly-detection',
            title: 'Anomaly Detection',
            tagline: 'Finds faulty water pumps by their sound',
            summary: "Finds faulty water pumps by their sound. A convolutional autoencoder learns what normal audio looks like as log-mel spectrograms, and classical detectors flag what doesn't fit.",
            desc: "This project is a university study on detecting anomalies in water-pump audio recordings. Each recording is split into short windows and converted into log-mel spectrograms, and a convolutional autoencoder is trained on normal sounds only. The compressed representations it learns are then fed to classical detectors such as Isolation Forest, Local Outlier Factor and One-Class SVM, and compared with the autoencoder's own reconstruction error. The Python pipeline runs end to end in a Jupyter notebook and is covered by unit tests written with pytest.",
            tags: ['Python', 'Autoencoder', 'Jupyter', 'pytest'],
            link: 'https://github.com/JacopoSimonini/Anomaly_Detection',
            linkLabel: 'View on GitHub',
            image: 'assets/projects/anomaly-detection.webp',
            date: '2026-10-08',
            cool: 3,
            featured: true
        },
        {
            id: 'ris-drone',
            title: 'RIS-Drone Simulation',
            tagline: 'MATLAB drone simulation with RIS at 10.7 GHz',
            summary: 'Simulates a drone talking to several transmitters through Reconfigurable Intelligent Surfaces at 10.7 GHz, and measures how flight pattern and speed change the signal.',
            desc: 'This project provides a MATLAB-based simulation for modeling wireless communication between a drone and multiple transmitters enhanced by Reconfigurable Intelligent Surfaces (RIS). The simulation leverages the QuaDRiGa channel model to evaluate how different movement patterns, speeds, and transmitter configurations affect signal propagation in a high-frequency environment at 10.7 GHz. It is designed for research and experimentation in wireless communication systems, RIS-assisted propagation, and UAV (drone) mobility modeling.',
            tags: ['MATLAB', 'QuaDRiGa', 'Wireless'],
            link: 'https://github.com/JacopoSimonini/simulate_drone',
            linkLabel: 'View on GitHub',
            image: 'assets/projects/ris-drone.webp',
            date: '2025-03-28',
            cool: 4,
            featured: false
        },
        {
            id: 'dschat',
            title: 'DSChat',
            tagline: 'Chat with AI models from a Nintendo DS Lite',
            summary: 'Chat with Claude, Gemini, Qwen, OpenAI or a local model from a Nintendo DS Lite: type on the touch keyboard or hold Y to speak, and the answer streams onto the top screen.',
            desc: "DSChat turns a Nintendo DS Lite into an AI chat terminal. The DS app, written in C with the BlocksDS toolchain, shows the conversation on the top screen and a touch keyboard on the bottom one, and its microphone can be used for voice input. Since the DS Lite's 2004 Wi-Fi only knows open or WEP networks and no modern TLS, a Linux laptop creates a small access point just for the DS and runs a Python relay: it keeps the API keys, talks to the AI providers (Claude, Gemini, Qwen, OpenAI, or a local Ollama model) and turns speech into text locally with Whisper. The DS speaks a tiny plain-TCP protocol to the relay and never gets internet access itself.",
            tags: ['C', 'Python', 'BlocksDS', 'Whisper', 'LLM APIs'],
            link: 'https://github.com/JacopoSimonini/DSChat',
            linkLabel: 'View on GitHub',
            image: 'assets/projects/dschat.webp',
            date: '2026-11-15',
            cool: 2,
            featured: true
        },
        {
            id: 'ecommerce',
            title: 'Ecommerce',
            tagline: 'Full-stack online shopping web app',
            summary: 'A full-stack online shop: product browsing, user accounts, a shopping cart and order processing, built with a modular structure that is easy to extend.',
            desc: 'This project is a full-stack e-commerce web application designed to deliver a seamless online shopping experience. It includes core functionalities such as product browsing, user authentication, shopping cart management, and order processing. The application is structured with a scalable and modular architecture, making it suitable for learning purposes, rapid prototyping, or further extension into a production-ready system.',
            tags: ['Python', 'JavaScript', 'HTML & CSS'],
            link: 'https://github.com/JacopoSimonini/ecommerce',
            linkLabel: 'View on GitHub',
            image: 'assets/projects/ecommerce.webp',
            date: '2023-06-09',
            cool: 5,
            featured: false
        },
        {
            id: 'todo-list',
            title: 'ToDo List Manager',
            tagline: 'C++ application, tested with Google Test',
            summary: 'A C++ application to create and manage several to-do lists, with a clean object-oriented design, lists saved to file and unit tests written with Google Test.',
            desc: 'This project is a modular and extensible To-Do List Manager developed in C++. It enables users to create and manage multiple task lists efficiently. The application showcases a clean object-oriented design, incorporates file-based persistence for data storage, and includes comprehensive unit testing implemented with Google Test.',
            tags: ['C++', 'Google Test', 'CMake'],
            link: 'https://github.com/JacopoSimonini/toDoList',
            linkLabel: 'View on GitHub',
            image: 'assets/projects/todo-list.webp',
            date: '2024-10-10',
            cool: 6,
            featured: false
        },
        {
            id: 'mirrored-website',
            title: 'Mirrored Website',
            tagline: 'Frontend clone of "The Tennessean" (2023)',
            summary: 'A university assignment that rebuilds the frontend of "The Tennessean" news website, mirroring its layout and interface as they looked in 2023.',
            desc: "This project is a university assignment focused on replicating the frontend design of the 'The Tennessean' website. The objective is to closely mirror its layout and user interface as it appeared in 2023, acknowledging that the website's current design may have since changed.",
            tags: ['HTML', 'CSS', 'JavaScript'],
            link: 'https://github.com/JacopoSimonini/ppm-project',
            linkLabel: 'View on GitHub',
            image: 'assets/projects/mirrored-website.webp',
            date: '2023-04-21',
            cool: 7,
            featured: false
        }
    ]
};
