import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import hero from "@/assets/hero.jpg";
import pHeadphones from "@/assets/p-headphones.jpg";
import pPhone from "@/assets/p-phone.jpg";
import pWatch from "@/assets/p-watch.jpg";
import pLaptop from "@/assets/p-laptop.jpg";
import pEarbuds from "@/assets/p-earbuds.jpg";
import pSpeaker from "@/assets/p-speaker.jpg";
import pTablet from "@/assets/p-tablet.jpg";
import pController from "@/assets/p-controller.jpg";
import pDrone from "@/assets/p-drone.jpg";
import pVr from "@/assets/p-vr.jpg";
import pKeyboard from "@/assets/p-keyboard.jpg";
import pMouse from "@/assets/p-mouse.jpg";
import pPowerbank from "@/assets/p-powerbank.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TRONICO — Calidad en electrónica con 5 años de garantía" },
      {
        name: "description",
        content:
          "TRONICO es calidad. Tienda de productos electrónicos: smartphones, audio, gaming y más con 5 años de garantía. Pide por WhatsApp.",
      },
      { property: "og:title", content: "TRONICO — TRONICO ES CALIDAD" },
      { property: "og:description", content: "Tu tienda de electrónica con 5 años de garantía." },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Product = { name: string; price: string; img: string };

const products: Product[] = [
  { name: "Auriculares ProSound X", price: "$129", img: pHeadphones },
  { name: "Smartphone Tronico T9", price: "$599", img: pPhone },
  { name: "Smartwatch Pulse 4", price: "$179", img: pWatch },
  { name: "Laptop UltraBook 14", price: "$899", img: pLaptop },
  { name: "Earbuds AirSonic", price: "$79", img: pEarbuds },
  { name: "Altavoz BoomBlue", price: "$95", img: pSpeaker },
  { name: "Tablet TronPad 11", price: "$349", img: pTablet },
  { name: "Mando GameForce", price: "$59", img: pController },
  { name: "Drone SkyVision 4K", price: "$429", img: pDrone },
  { name: "Visor VR Inmersia", price: "$499", img: pVr },
  { name: "Teclado Mecánico RGB", price: "$89", img: pKeyboard },
  { name: "Mouse Gaming Pro", price: "$49", img: pMouse },
];

const gallery = [pPhone, pHeadphones, pLaptop, pWatch, pSpeaker, pVr, pDrone, pPowerbank];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: `url(${hero})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
        <div className="relative container mx-auto px-6 py-32 md:py-44 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-semibold tracking-widest uppercase mb-6">
            Tecnología premium · 5 años de garantía
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-6">
            <span className="bg-clip-text text-transparent bg-[image:var(--gradient-brand)]">
              TRONICO
            </span>
            <br />
            <span className="text-foreground">ES CALIDAD</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10">
            Los mejores productos electrónicos al alcance de tu mano. Diseño, potencia y respaldo
            que solo TRONICO puede darte.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#productos"
              className="px-8 py-3.5 rounded-xl bg-[image:var(--gradient-brand)] text-primary-foreground font-semibold shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
            >
              Ver productos
            </a>
            <a
              href="#contacto"
              className="px-8 py-3.5 rounded-xl border border-border bg-surface/50 backdrop-blur font-semibold hover:border-accent transition"
            >
              Contactar ahora
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="container mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-bold tracking-widest uppercase mb-2">Catálogo</p>
          <h2 className="text-4xl md:text-5xl font-black">Productos destacados</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <article
              key={p.name}
              className="group rounded-2xl bg-[image:var(--gradient-card)] border border-border overflow-hidden shadow-[var(--shadow-card)] hover:border-accent transition-all hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden bg-background">
                <img
                  src={p.img}
                  alt={p.name}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold mb-1">{p.name}</h3>
                <p className="text-2xl font-black text-accent">{p.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PORQUE ELEGIR */}
      <section id="porque" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[image:var(--gradient-brand)] opacity-20" />
        <div className="relative container mx-auto px-6 text-center max-w-3xl">
          <p className="text-accent text-sm font-bold tracking-widest uppercase mb-3">
            ¿Por qué elegir TRONICO?
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6">5 años de garantía</h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            En TRONICO trabajamos para que nuestros productos sean de la mayor calidad, y estamos
            tan convencidos de ello que damos <span className="text-accent font-semibold">5 años de garantía</span>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { t: "Calidad certificada", d: "Componentes premium en cada producto." },
              { t: "5 años de garantía", d: "Respaldo total post-venta." },
              { t: "Atención cercana", d: "Te acompañamos en todo el proceso." },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl bg-surface/80 backdrop-blur border border-border p-6">
                <h3 className="font-bold text-lg mb-1 text-accent">{f.t}</h3>
                <p className="text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO COMPRAR */}
      <section id="comprar" className="container mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-bold tracking-widest uppercase mb-2">Proceso de pedido</p>
          <h2 className="text-4xl md:text-5xl font-black">Cómo comprar</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            En nuestra tienda online puedes elegir el producto que más te guste y para llevártelo
            solo debes ponerte en contacto con nosotros a través de nuestros canales de pedido.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Explora", d: "Recorre nuestro catálogo y elige tu producto favorito." },
            { n: "02", t: "Contáctanos", d: "Escríbenos por WhatsApp o email indicando el producto." },
            { n: "03", t: "Recíbelo", d: "Coordinamos pago y entrega en tu zona." },
          ].map((s) => (
            <div
              key={s.n}
              className="relative rounded-2xl bg-[image:var(--gradient-card)] border border-border p-8 shadow-[var(--shadow-card)]"
            >
              <div className="text-6xl font-black bg-clip-text text-transparent bg-[image:var(--gradient-brand)] mb-3">
                {s.n}
              </div>
              <h3 className="text-xl font-bold mb-2">{s.t}</h3>
              <p className="text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="container mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-accent text-sm font-bold tracking-widest uppercase mb-2">Galería</p>
          <h2 className="text-4xl md:text-5xl font-black">Nuestros productos en acción</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((src, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl border border-border group ${
                i === 0 || i === 5 ? "md:row-span-2 md:col-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <img
                src={src}
                alt={`Galería ${i + 1}`}
                width={768}
                height={768}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="relative py-24">
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-60" />
        <div className="relative container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-bold tracking-widest uppercase mb-2">Contacto</p>
            <h2 className="text-4xl md:text-5xl font-black">Hablemos</h2>
            <p className="text-muted-foreground mt-4">
              Para comprar un producto puedes ponerte en contacto con nosotros a través de
              nuestros canales de compra.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="https://wa.me/000000000"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[image:var(--gradient-card)] border border-border p-6 text-center hover:border-accent transition shadow-[var(--shadow-card)]"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[image:var(--gradient-brand)] flex items-center justify-center mb-4 text-2xl">
                💬
              </div>
              <h3 className="font-bold mb-1">WhatsApp</h3>
              <p className="text-accent font-semibold">+00 000 000 000</p>
            </a>
            <a
              href="mailto:contacto@tronico.com"
              className="rounded-2xl bg-[image:var(--gradient-card)] border border-border p-6 text-center hover:border-accent transition shadow-[var(--shadow-card)]"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[image:var(--gradient-brand)] flex items-center justify-center mb-4 text-2xl">
                ✉️
              </div>
              <h3 className="font-bold mb-1">Email</h3>
              <p className="text-accent font-semibold">contacto@tronico.com</p>
            </a>
            <div className="rounded-2xl bg-[image:var(--gradient-card)] border border-border p-6 text-center shadow-[var(--shadow-card)]">
              <div className="w-12 h-12 mx-auto rounded-xl bg-[image:var(--gradient-brand)] flex items-center justify-center mb-4 text-2xl">
                📍
              </div>
              <h3 className="font-bold mb-1">Zona de entrega</h3>
              <p className="text-accent font-semibold">Toda la ciudad y alrededores</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} TRONICO · TRONICO ES CALIDAD
      </footer>
    </div>
  );
}
