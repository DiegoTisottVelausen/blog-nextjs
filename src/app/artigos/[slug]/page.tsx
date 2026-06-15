import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css"
import {
  getArtigoBySlug,
  getArtigos,
} from "@/lib/artigos";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const artigos = await getArtigos();

  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;

  const artigo =
    await getArtigoBySlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
    };
  }

  return {
    title: artigo.titulo,
    description: artigo.descricao,
  };
}

export default async function ArtigoPage(
  { params }: Props
) {
  const { slug } = await params;

  const artigo =
    await getArtigoBySlug(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <main
      className={styles.container}
    >
      <h1 className={styles.titulo}>{artigo.titulo}</h1>

      <br />

      <p className={styles.meta}>
        <strong>Autor:</strong>{" "}
        {artigo.autor}
      </p>

      <p className={styles.meta}>
        <strong>Data:</strong>{" "}
        {new Date(
          artigo.data
        ).toLocaleDateString("pt-BR")}
      </p>

      <hr
        style={{
          margin: "2rem 0",
        }}
      />

        <div className={styles.conteudo}>
            {artigo.conteudo
                .split("\n\n")
                .map((paragrafo, index) => (
                <p
                    key={index}                    
                >
                    {paragrafo}
                </p>
            ))}
        </div>

        <Link className={styles.voltar} href="/">
          ← Voltar para os artigos
        </Link>
        
    </main>
  );
}