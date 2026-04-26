// src/pages/Principal.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";

function Principal() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    // Verifica se há um usuário autenticado
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        // Não autenticado → redireciona para login
        navigate("/login");
        return;
      }

      try {
        // Busca os dados adicionais do Firestore usando o UID
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUsuario(docSnap.data());
        }
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      } finally {
        setCarregando(false);
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  async function handleSair() {
    await signOut(auth);
    navigate("/login");
  }

  function formatarData(dataISO) {
    if (!dataISO) return "";
    const [ano, mes, dia] = dataISO.split("-");
    return `${dia}/${mes}/${ano}`;
  }

  if (carregando) {
    return (
      <div style={styles.container}>
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.titulo}>Página Principal</h1>

        {usuario && (
          <div style={styles.dadosContainer}>
            <div style={styles.avatar}>
              {usuario.nome.charAt(0).toUpperCase()}
            </div>

            <div style={styles.campo}>
              <span style={styles.label}>Nome</span>
              <span style={styles.valor}>{usuario.nome}</span>
            </div>

            <div style={styles.campo}>
              <span style={styles.label}>Sobrenome</span>
              <span style={styles.valor}>{usuario.sobrenome}</span>
            </div>

            <div style={styles.campo}>
              <span style={styles.label}>Data de Nascimento</span>
              <span style={styles.valor}>
                {formatarData(usuario.dataNascimento)}
              </span>
            </div>

            <div style={styles.campo}>
              <span style={styles.label}>E-mail</span>
              <span style={styles.valor}>{usuario.email}</span>
            </div>
          </div>
        )}

        <button style={styles.botaoSair} onClick={handleSair}>
          Sair
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
  },
  card: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  titulo: {
    margin: "0 0 8px 0",
    fontSize: "24px",
    fontWeight: "500",
  },
  dadosContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#1a73e8",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: "500",
    marginBottom: "4px",
  },
  campo: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #eee",
    paddingBottom: "8px",
  },
  label: {
    fontSize: "12px",
    color: "#888",
    marginBottom: "2px",
  },
  valor: {
    fontSize: "16px",
    color: "#333",
  },
  botaoSair: {
    padding: "10px",
    fontSize: "15px",
    backgroundColor: "#e8392a",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "4px",
  },
};

export default Principal;
