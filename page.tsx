"use client";

import React, { useState } from "react";
import {
  Cpu,
  Layers,
  Terminal,
  Mail,
  Globe,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Send,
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
    githubUrl: "https://github.com/tu-usuario/esp32-rs485-node",
  },
  {
    slug: "kicad-custom-libs",
    title: "Librerías KiCad a Medida",
    subtitle: "Símbolos esquemáticos, huellas SMD/THT y modelos 3D",
    status: "Probada en banco",
    layers: "Símbolos + Footprints",
    tags: ["Symbol Editor", "Footprint Editor", "STEP / GLB"],
    summary:
      "Colección de componentes creados bajo estándares de fabricación, verificando pads, courtyard, serigrafía y alineación de modelos 3D para evitar errores de montaje.",
  },
];

export default function Home() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");

    setTimeout(() => {
      setFormStatus("sent");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navegación */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-mono text-lg font-bold tracking-tight">
            <Cpu className="h-5 w-5 text-emerald-400" />
            <span>
              PCB<span className="text-emerald-400">.Lab</span>
            </span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate-400 md:flex">
            <a href="#servicios" className="transition hover:text-white">
              Servicios
            </a>
            <a href="#portafolio" className="transition hover:text-white">
              Portafolio
            </a>
            <a href="#contacto" className="transition hover:text-white">
              Contacto
            </a>
          </nav>
          <a
            href="#contacto"
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Cotizar proyecto
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Diseño de Hardware · IoT &amp; Control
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
              {/* Servicio 1 */}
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

              {/* Servicio 2 */}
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

              {/* Servicio 3 */}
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

        {/* Portafolio */}
        <section id="portafolio" className="border-t border-slate-800/80 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-14 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white">Portafolio</h2>
              <p className="mt-3 text-slate-400">
                Proyectos reales de diseño electrónico y librerías en KiCad.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-7"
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
                          className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-300"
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
                        <Globe className="h-4 w-4" /> Ver repositorio{" "}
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
        <section id="contacto" className="border-t border-slate-800/80 bg-slate-900/40 py-24">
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
                  href="mailto:tu-correo@ejemplo.com"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <Mail className="h-5 w-5 text-emerald-400" />
                  tu-correo@ejemplo.com
                </a>
                <a
                  href="https://github.com/tu-usuario"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <Globe className="h-5 w-5 text-emerald-400" />
                  github.com/tu-usuario
                </a>
                <a
                  href="https://linkedin.com/in/tu-usuario"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <Globe className="h-5 w-5 text-emerald-400" />
                  linkedin.com/in/tu-usuario
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-7"
            >
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Nombre
                </label>
                <input
                  required
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  required
                  type="email"
                  placeholder="nombre@empresa.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Servicio de interés
                </label>
                <select className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500">
                  <option>Prototipo a PCB lista para fabricar</option>
                  <option>Creación de librerías KiCad</option>
                  <option>PCB + Firmware Bring-up</option>
                  <option>Otro / Consulta general</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Detalles del proyecto
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe brevemente qué hace tu placa o qué necesitas..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus !== "idle"}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
              >
                {formStatus === "sent" ? (
                  <>Mensaje enviado (simulación) ✓</>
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
        © {new Date().getFullYear()} PCB.Lab · Diseño electrónico con KiCad.
      </footer>
    </div>
  );
}