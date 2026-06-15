import Link from "next/link";
import { getArtigos } from "@/lib/artigos";
import styles from "./page.module.css";

export default async function Home() {
  const artigos = await getArtigos();

  return (
    <main className={styles.container}>
      <h1 className={styles.titulo}>
        Blog Next.js
      </h1>

      <p className={styles.subtitulo}>
        Projeto desenvolvido com Next.js 15,
        App Router e SEO Dinâmico.
      </p>

      <section className={styles.grid}>
        {artigos.map((artigo) => (
          <article
            key={artigo.id}
            className={styles.card}
          >
            <h2>{artigo.titulo}</h2>

            <p>
              <strong>Autor:</strong>{" "}
              {artigo.autor}
            </p>

            <p>
              <strong>Data:</strong>{" "}
              {new Date(
                artigo.data
              ).toLocaleDateString("pt-BR")}
            </p>

            <p>{artigo.descricao}</p>

            <Link
              href={`/artigos/${artigo.slug}`}
              className={styles.link}
            >
              Ler artigo →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}