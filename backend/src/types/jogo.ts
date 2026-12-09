export interface Jogo {
  id: string,
  nome: string,
  titulo: string,
  plataforma: string,
  genero: string,
  ano_lancamento: number
}

export interface CriarJogo {
  nome: string,
  titulo: string,
  plataforma: string,
  genero: string,
  ano_lancamento: number
}

export interface Usuario {
  id: string,
  nome: string,
  email: string,
  senha: string
}

export interface CriarUsuario {
  nome: string,
  email: string,
  senha: string
}

export interface UsuarioJogos {
  usuario_id: string,
  jogo_id: string
}