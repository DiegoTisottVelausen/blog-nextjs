import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.container}>
      <div className={styles.codigo}>
        404
      </div>

      <h1 className={styles.titulo}>
        Artigo não encontrado
      </h1>

      <p className={styles.texto}>
        O artigo que você está procurando
        não existe ou foi removido.
      </p>

      <Link
        href="/"
        className={styles.botao}
      >
        ← Voltar para o Blog
      </Link>
    </main>
  );
}