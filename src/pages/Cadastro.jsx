// src/pages/Cadastro.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";

function Cadastro() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    senha: "",
    nome: "",
    sobrenome: "",
    dataNascimento: "",
  });

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleCadastro() {
    setMensagem("");
    setErro("");

    const { email, senha, nome, sobrenome, dataNascimento } = form;

    if (!email || !senha || !nome || !sobrenome || !dataNascimento) {
      setErro("Preencha todos os campos.");
      return;
    }

    setCarregando(true);

    try {
      // 1. Cria o usuário no Firebase Authentication
      const credencial = await createUserWithEmailAndPassword(auth, email, senha);
      const uid = credencial.user.uid;

      // 2. Salva os dados adicionais no Firestore, incluindo o UID
      await setDoc(doc(db, "usuarios", uid), {
        uid,
        nome,
        sobrenome,
        dataNascimento,
        email,
        criadoEm: new Date().toISOString(),
      });

      setMensagem("Usuário cadastrado com sucesso!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setErro("Este e-mail já está cadastrado.");
      } else if (error.code === "auth/weak-password") {
        setErro("A senha deve ter no mínimo 6 caracteres.");
      } else {
        setErro("Erro ao cadastrar: " + error.message);
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.titulo}>Cadastro</h1>

        <input
          style={styles.input}
          type="email"
          name="email"
          placeholder="E-mail"
          value={form.email}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          type="password"
          name="senha"
          placeholder="Senha"
          value={form.senha}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          type="text"
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          type="text"
          name="sobrenome"
          placeholder="Sobrenome"
          value={form.sobrenome}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          type="date"
          name="dataNascimento"
          placeholder="Data de Nascimento"
          value={form.dataNascimento}
          onChange={handleChange}
        />

        <button
          style={styles.botao}
          onClick={handleCadastro}
          disabled={carregando}
        >
          {carregando ? "Cadastrando..." : "Cadastrar"}
        </button>

        {mensagem && <p style={styles.sucesso}>{mensagem}</p>}
        {erro && <p style={styles.erro}>{erro}</p>}

        <p style={styles.link}>
          Já tem conta? <Link to="/login">Fazer login</Link>
        </p>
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
    gap: "12px",
  },
  titulo: {
    margin: "0 0 8px 0",
    fontSize: "24px",
    fontWeight: "500",
  },
  input: {
    padding: "10px 12px",
    fontSize: "15px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "100%",
    boxSizing: "border-box",
  },
  botao: {
    padding: "10px",
    fontSize: "15px",
    backgroundColor: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "4px",
  },
  sucesso: {
    color: "green",
    margin: 0,
    fontSize: "14px",
  },
  erro: {
    color: "red",
    margin: 0,
    fontSize: "14px",
  },
  link: {
    textAlign: "center",
    fontSize: "14px",
    margin: 0,
  },
};

export default Cadastro;
