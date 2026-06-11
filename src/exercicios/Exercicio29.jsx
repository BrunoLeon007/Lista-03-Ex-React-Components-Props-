function ListaFiltrada({ lista, criterio }) {
  const itens = lista.filter(criterio)

  return (
    <ul>
      {itens.map((item) => (
        <li key={item.id}>{item.nome}</li>
      ))}
    </ul>
  )
}

function Exercicio29() {
  const alunos = [
    { id: 1, nome: 'Bruno', aprovado: true },
    { id: 2, nome: 'Natalia', aprovado: false },
    { id: 3, nome: 'Dan Ravi', aprovado: true },
  ]

  return <ListaFiltrada lista={alunos} criterio={(aluno) => aluno.aprovado} />
}

export default Exercicio29
