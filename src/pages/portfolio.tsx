import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Linkedin, Github, Atom, Code, Layout, Palette, Monitor } from "lucide-react";
import { SkillCard } from "@/components/ui/SkillCard";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
export default function Portfolio() {

    const [activeSection, setActiveSection] = useState<string>("");

    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>("section[id]");

        const onScroll = () => {
            let current = "";

            sections.forEach((section) => {
                const sectionTop = section.offsetTop - 200;

                if (window.scrollY >= sectionTop) {
                    current = section.id;
                }
            });

            setActiveSection(current);
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground px-6">
            {/* Logo */}
            <header className="fixed top-10 left-6 z-50">
                <h1 className="font-bold text-xl">DNC</h1>
            </header>

            {/* Nav vertical */}
            <nav className="fixed left-6 top-1/2 -translate-y-1/2 text-sm flex flex-col items-center gap-16">
                 <a
                    href="#home"
                    className={`block rotate-[-90deg] tracking-widest transition-colors ${activeSection === "home"
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Home
                </a>

                <a
                    href="#projects"
                    className={`block rotate-[-90deg] tracking-widest transition-colors ${activeSection === "projects"
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Projects
                </a>

                <a
                    href="#about"
                    className={`block rotate-[-90deg] tracking-widest transition-colors ${activeSection === "about"
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    About me
                </a>

                <a
                    href="#contact"
                    className={`block rotate-[-90deg] tracking-widest transition-colors ${activeSection === "contact"
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                >
                    Contact
                </a>
            </nav>


            {/* Hero */}
            <section id="home" className="max-w-7xl mx-auto flex justify-center items-center h-[40vh] mb-16">
                <h2 className="text-4xl tracking-wide font-pixel">
                    front-end web{" "}
                    <span className="text-muted-foreground">(developer)</span>
                </h2>
            </section>

            {/* Projects */}
            <section id="projects" className="max-w-7xl mx-auto mb-32">
                <div className="flex justify-end mb-12">
                    <h2 className="text-3xl font-bold border-b-4 border-black inline-block pb-2">
                        Projects
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Project 1 - TCC */}
                    <div className="flex gap-6">
                        <Card className="w-64 h-40 flex items-center justify-center">
                            <span className="text-muted-foreground">Preview</span>
                        </Card>

                        <div className="space-y-3">
                            <h4 className="font-semibold">Final Thesis (CNN Image Classification)</h4>
                            <p className="text-sm text-muted-foreground max-w-sm text-justify">
                                This project is my undergraduate final thesis, developed in Python using
                                TensorFlow. It implements a Convolutional Neural Network (CNN) designed to
                                classify medical images as virus-positive or non-virus, focusing on image
                                preprocessing, model training, and evaluation.
                            </p>

                            <div className="flex gap-2 flex-wrap">
                                <Badge variant="secondary">python</Badge>
                                <Badge variant="secondary">tensorflow</Badge>
                                <Badge variant="secondary">cnn</Badge>
                                <Badge variant="secondary">machine learning</Badge>
                            </div>
                        </div>
                    </div>

                    {/* Project 2 - UBS Expense Manager */}
                    <div className="flex gap-6">
                        <Card className="w-64 h-40 flex items-center justify-center">
                            <span className="text-muted-foreground">Preview</span>
                        </Card>

                        <div className="space-y-3">
                            <h4 className="font-semibold">UBS Expense Manager</h4>
                            <p className="text-sm text-muted-foreground max-w-sm text-justify">
                                UBS Expense Manager is a project developed as part of the trainee selection
                                process for the UBS Group. The application focuses on expense tracking,
                                categorization, and financial visualization, following clean architecture
                                and business-oriented requirements.
                            </p>

                            <div className="flex gap-2 flex-wrap">
                                <Badge variant="secondary">typescript</Badge>
                                <Badge variant="secondary">frontend</Badge>
                                <Badge variant="secondary">business logic</Badge>
                            </div>
                        </div>
                    </div>

                    {/* Project 3 - Route Search */}
                    <div className="flex gap-6">
                        <Card className="w-64 h-40 flex items-center justify-center">
                            <span className="text-muted-foreground">Preview</span>
                        </Card>

                        <div className="space-y-3">
                            <h4 className="font-semibold">Route Search</h4>
                            <p className="text-sm text-muted-foreground max-w-sm text-justify">
                                Route Search is a project developed during the Mobile Development and
                                Artificial Intelligence courses. It is an implementation of the A* (A-star)
                                algorithm, focusing on optimal pathfinding, heuristic evaluation, and
                                performance efficiency.
                            </p>

                            <div className="flex gap-2 flex-wrap">
                                <Badge variant="secondary">a*</Badge>
                                <Badge variant="secondary">algorithms</Badge>
                                <Badge variant="secondary">artificial intelligence</Badge>
                                <Badge variant="secondary">mobile</Badge>
                            </div>
                        </div>
                    </div>

                    {/* Project 4 - Fisio Flow */}
                    <div className="flex gap-6">
                        <Card className="w-64 h-40 flex items-center justify-center">
                            <span className="text-muted-foreground">Preview</span>
                        </Card>

                        <div className="space-y-3">
                            <h4 className="font-semibold">Fisio Flow</h4>
                            <p className="text-sm text-muted-foreground max-w-sm text-justify">
                                Fisio Flow is an application developed during the Entrepreneurship course
                                at university. The app uses Artificial Intelligence for motion detection,
                                aiming to assist physical therapy exercises through real-time movement
                                analysis and feedback.
                            </p>

                            <div className="flex gap-2 flex-wrap">
                                <Badge variant="secondary">artificial intelligence</Badge>
                                <Badge variant="secondary">motion detection</Badge>
                                <Badge variant="secondary">health tech</Badge>
                                <Badge variant="secondary">entrepreneurship</Badge>
                            </div>
                        </div>
                    </div>

                </div>
            </section>


            {/* About */}
            <section id="about" className="w-full mb-32">
                <div className="max-w-7xl mx-auto">

                    <div className="mb-16 flex justify-start">
                        <h2 className="text-3xl font-bold border-b-4 border-black inline-block pb-2">
                            About me
                        </h2>
                    </div>


                    <div className="mb-16 flex-col justify-self-center w-[600px]">
                        <h3 className="text-2xl font-semibold mb-4 flex justify-start">
                            Heloisie Marcelli
                        </h3>

                        <p className="text-gray-600 text-justify">
                            I started my journey in programming through a technical course. Later, I was
                            admitted to UNICAMP in Systems Information, and at the same time I began working
                            at a fintech. There, I contributed to the development of internal IPs, working
                            with Angular and Flutter. Since then, I have
                            been constantly challenging myself, focusing on delivering high-quality work
                            and pushing my boundaries through each project.
                        </p>

                    </div>

                    {/* Skills */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <SkillCard
                            icon={Palette}
                            title="Interface & Design"
                            description="Briefing, wireframe, UX, UI and branding."
                        />

                        <SkillCard
                            icon={Code}
                            title="HTML & CSS"
                            description="Responsive websites with fast loading."
                        />

                        <SkillCard
                            icon={Monitor}
                            title="Angular"
                            description="Build your system with node.js."
                        />

                        <SkillCard
                            icon={Layout}
                            title="AI"
                            description="Machine Learning and neural Networks"
                        />
                    </div>

                    {/* Experiências */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <Card className="shadow-none w-[374px] h-[264px]">
                            <CardContent className="flex h-full gap-4">
                                {/* Separador */}
                                <Separator orientation="vertical" className="h-full" />

                                {/* Conteúdo */}
                                <div className="text-left">
                                    <h4 className="font-bold text-base mb-4">
                                        I had experiences with
                                    </h4>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li>FrontEnd developer</li>
                                        <li>Knowledge in HTML</li>
                                        <li>Knowledge in CSS</li>
                                        <li>Coding JavaScript</li>
                                        <li>Trello</li>
                                        <li>GitLab / GitHub</li>
                                        <li>Coding / Version Control</li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-none w-[374px] h-[264px]">
                            <CardContent className="flex h-full p-6 gap-4">
                                <Separator orientation="vertical" className="h-full" />

                                <div className="text-left">
                                    <h4 className="font-bold text-base mb-4">
                                        I have years of experience with
                                    </h4>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li>Coding TypeScript</li>
                                        <li>Understanding UI / UX</li>
                                        <li>Angular</li>
                                        <li>Flutter</li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-none w-[374px] h-[264px]">
                            <CardContent className="flex h-full p-6 gap-4">
                                <Separator orientation="vertical" className="h-full" />

                                <div className="text-left">
                                    <h4 className="font-bold text-base mb-4">
                                        I currently study about
                                    </h4>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li>Artificial Intelligence</li>
                                        <li>Machine Learning</li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </section>

            {/* Contact */}
            <section id="contact">
                <div>
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-bold mb-8">Contact</h2>
                    </div>

                    <div className="flex justify-center gap-8 flex-wrap">

                        <a
                            href="https://www.linkedin.com/in/heloisie-marcelli/"
                            aria-label="LinkedIn"
                            className="text-blue-600 hover:scale-110 transition-transform duration-200"
                        >
                            <Linkedin className="w-8 h-8" />
                        </a>

                        <a
                            href="https://github.com/Heloisie"
                            aria-label="GitHub"
                            className="text-gray-800 hover:scale-110 transition-transform duration-200"
                        >
                            <Github className="w-8 h-8" />
                        </a>

                    </div>
                </div>
            </section>
        </div>
    );
}