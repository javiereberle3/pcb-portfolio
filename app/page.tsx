"use client";

import React, { useState } from "react";
import {
  Cpu,
  Layers,
  Terminal,
  Mail,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Send,
  Menu,
  X,
} from "lucide-react";

interface Project {
  slug: string;
  title: string;
  subtitle: string;
  status: "En desarrollo" | "Fabricada" | "Probada en banco";
  layers: string;
  tags: string[];
  summary: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    slug: "esp32-rs485-node",
    title: "ESP32_RS485_Node",
    subtitle: "Nodo industrial IoT con comunicación RS-485 aislada",
    status: "En desarrollo",
    layers: "2 capas · FR4 1.6mm",
    tags: ["KiCad 10", "ESP32", "RS-485", "JLCPCB"],
    summary:
      "Placa de control diseñada desde cero: captura esquemática, librería de huellas personalizada, ruteo con reglas de fabricación para JLCPCB, DRC limpio y preparación para firmware bring-up.",
    githubUrl: "https://github.com/javiereberle3/esp32-rs485-node",
  },
];

const steps = [
  {
    number: "01",
    title: "Definición y alcance",
    time: "1–2 días",
    description:
      "Revisamos tu idea, diagrama o lista de componentes para acordar requerimientos, dimensiones y presupuesto cerrado antes de empezar.",
  },
  {
    number: "02",
    title: "Esquemático y diseño de PCB",
    time: "3–7 días",
    description:
      "Desarrollo en KiCad con validación ERC/DRC, envío de avances en PDF/3D para tu revisión y ajustes incluidos.",
  },
  {
    number: "03",
    title: "Entrega lista para fábrica",
    time: "1 día",
    description:
      "Te entrego el paquete final (Gerbers, Drill, BOM en CSV, STEP y archivos fuente) listo para subir a JLCPCB o PCBWay.",
  },
];

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export default function Home() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xljnpkyb", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setFormStatus("sent");
        form.reset();
      } else {
        setFormStatus("idle");
        alert("Hubo un problema al enviar el mensaje. Intenta de nuevo.");
      }
    } catch {
      setFormStatus("idle");
      alert("Error de conexión. Intenta de nuevo.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navegación */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-mono text-lg font-bold tracking-tight">
            <Cpu className="h-5 w-5 text-emerald-400" />
            <span>
              Javier<span className="text-emerald-400">.Eberle</span>
            </span>
          </a>

          <nav className="hidden gap-8 text-sm font-medium text-slate-400 md:flex">
            <a href="#servicios" className="transition hover:text-white">
              Servicios
            </a>
            <a href="#proceso" className="transition hover:text-white">
              Cómo trabajo
            </a>
            <a href="#portafolio" className="transition hover:text-white">
              Portafolio
            </a>
            <a href="#contacto" className="transition hover:text-white">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 sm:inline-flex"
            >
              Cotizar proyecto
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 transition hover:border-slate-700 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable en celular */}
        {mobileMenuOpen && (
          <nav className="border-t border-slate-800 bg-slate-950 px-6 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-slate-300">
              <a
                href="#servicios"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 transition hover:text-white"
              >
                Servicios
              </a>
              <a
                href="#proceso"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 transition hover:text-white"
              >
                Cómo trabajo
              </a>
              <a
                href="#portafolio"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 transition hover:text-white"
              >
                Portafolio
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 transition hover:text-white"
              >
                Contacto
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex justify-center rounded-lg bg-emerald-500 px-4 py-2.5 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Cotizar proyecto
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Javier Eberle · Diseño de Hardware &amp; PCB
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              De tu idea o prototipo a una{" "}
              <span className="text-emerald-400">PCB lista para fabricar</span>.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              Diseño esquemáticos limpios, librerías a medida y placas en KiCad
              optimizadas para fabricación (JLCPCB / PCBWay), con entrega de
              Gerbers, BOM y soporte de puesta en marcha.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Hablemos de tu placa <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#portafolio"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
              >
                Ver portafolio
              </a>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="border-t border-slate-800/80 bg-slate-900/40 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white">Servicios</h2>
              <p className="mt-3 text-slate-400">
                Soluciones claras y entregables listos para mandar directo a fábrica.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:border-emerald-500/40">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Layers className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">Prototipo a PCB Fabricable</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Convierto tu circuito en protoboard o diagrama de bloques en una placa
                  profesional verificada con ERC y DRC.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Esquemático y layout 2/4 capas
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Gerbers, Drill y BOM (CSV)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Renders 3D y archivos STEP
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:border-emerald-500/40">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">Librerías KiCad a Pedido</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Creación de símbolos esquemáticos, huellas SMD/THT y modelos 3D exactos
                  a partir del datasheet del fabricante.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Pads y courtyard verificados
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Serigrafía clara y legible
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Entrega en formato KiCad 10
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:border-emerald-500/40">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Terminal className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">PCB + Firmware Bring-up</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Integración de hardware IoT y control simple (ESP32, sensores, RS-485)
                  con código base de prueba para validar la placa.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Checklist de encendido seguro
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Test de buses y periféricos
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Documentación en README
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo trabajo + Sobre mí */}
        <section id="proceso" className="border-t border-slate-800/80 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white">Cómo trabajo</h2>
              <p className="mt-3 text-slate-400">
                Un proceso simple, transparente y con plazos estimados para proyectos de 2 a 4 capas.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-7"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-emerald-400">
                      {step.number}
                    </span>
                    <span className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-300">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/30 p-7 md:p-9">
              <h3 className="text-xl font-semibold text-white">Sobre mí</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">
                Soy Javier Eberle, diseñador de hardware y PCBs freelance especializado en
                KiCad. Trabajo de forma remota con emprendedores, desarrolladores y equipos
                que necesitan pasar de un circuito o prototipo a archivos de fabricación
                limpios, prolijos y verificados. Priorizo la comunicación directa, los
                esquemáticos legibles y las reglas claras de manufactura para evitar sorpresas
                al momento de fabricar.
              </p>
            </div>
          </div>
        </section>

        {/* Portafolio */}
        <section id="portafolio" className="border-t border-slate-800/80 bg-slate-900/40 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white">Portafolio</h2>
              <p className="mt-3 text-slate-400">
                Proyectos reales de diseño electrónico en KiCad.
              </p>
            </div>

            <div className="grid gap-8 md:max-w-2xl">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-7"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-slate-400">{project.layers}</span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          project.status === "Probada en banco"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    <p className="mt-1 text-sm font-medium text-emerald-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.githubUrl && (
                    <div className="mt-6 border-t border-slate-800 pt-5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-emerald-400"
                      >
                        <GithubIcon className="h-4 w-4" /> Ver repositorio{" "}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="border-t border-slate-800/80 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Cuéntame sobre tu proyecto
              </h2>
              <p className="mt-4 leading-relaxed text-slate-400">
                Envíame los detalles básicos (objetivo del circuito, si ya tienes
                esquemático o lista de componentes, y fecha estimada) y te respondo con
                una propuesta.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <a
                  href="mailto:javiereberle3@gmail.com"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <Mail className="h-5 w-5 text-emerald-400" />
                  javiereberle3@gmail.com
                </a>
                <a
                  href="https://github.com/javiereberle3"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <GithubIcon className="h-5 w-5 text-emerald-400" />
                  github.com/javiereberle3
                </a>
                <a
                  href="https://www.linkedin.com/in/javier-eberle"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <LinkedinIcon className="h-5 w-5 text-emerald-400" />
                  linkedin.com/in/javier-eberle
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-7"
            >
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  required
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  placeholder="nombre@empresa.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label
                  htmlFor="servicio"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Servicio de interés
                </label>
                <select
                  id="servicio"
                  name="servicio"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                >
                  <option>Prototipo a PCB lista para fabricar</option>
                  <option>Creación de librerías KiCad</option>
                  <option>PCB + Firmware Bring-up</option>
                  <option>Otro / Consulta general</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="detalles"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Detalles del proyecto
                </label>
                <textarea
                  id="detalles"
                  name="detalles"
                  required
                  rows={4}
                  placeholder="Describe brevemente qué hace tu placa o qué necesitas..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus !== "idle"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
              >
                {formStatus === "sent" ? (
                  <>Mensaje enviado ✓</>
                ) : formStatus === "sending" ? (
                  <>Enviando...</>
                ) : (
                  <>
                    Enviar consulta <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        © 2026 Javier Eberle · Diseño electrónico con KiCad.
      </footer>
    </div>
  );
}
