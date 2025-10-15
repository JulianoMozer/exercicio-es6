// Array de alunos
const alunos = [
    { nome: "Ana", nota: 8 },
    { nome: "Bruno", nota: 5 },
    { nome: "Carlos", nota: 6 },
    { nome: "Daniela", nota: 9 },
    { nome: "Eduardo", nota: 4 }
  ];
  
  // Função para filtrar os aprovados
  const filtrarAprovados = (listaAlunos) => {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
  };
  
  // Executando a função e exibindo os resultados no console
  const aprovados = filtrarAprovados(alunos);
  console.log("Alunos aprovados:", aprovados);
  