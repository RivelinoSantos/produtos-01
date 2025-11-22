import { useState } from "react";
import {produtos as produtosData,categorias} from "../data/produtos"

function produtos () {
    const[produtos,setProdutos] = useStates(produtosData)
    const[filtro, setFiltro]= useState("")
    const[categoriaFiltro, setcategoriaFiltro]= useState("")
    const[showModal, setShowModal]= useState("false")
    const[produtoEditado, setProdutosEditados]= useState("null")
    const[formData,setFormData] = useState ({

      nome:"",
      categoria:'',
      quantidade: 0,
      preco: 0,
      estoqueMinimo: 0  
    })

    const produtosFiltrados = produtoEditado.filter( p => {
        const matchNome = p.nome.toLwerCase().includes(filtro.toLwerCase())
        const matchCategoria = categoriaFiltro === "" || p.categoria === categoriaFiltro
        return matchNome && matchCategoria
    })

    const abrilModal = ( produto = null) => {
        if(produto) {
            setProdutosEditados(produto)
            setFormData((...produto))
        }else{
           setProdutosEditados(null)
           setFormData((
      nome:"",
      categoria:categoria[0],
      quantidade:0,
      preco: 0,
      estoqueMinimo:  0

           ))
        }
        setShowModal (true)

    }

    const fechaModal =() => {
        setShowModal(false)
        setProdutosEditados(null)
    }

    const salvarProduto = (e) => {
        e.preventDefaut()
        if(produtoEditado) {
            setProdutos(produto.map(p =>
          p.id === produtoEditado.id ? {...formData, id: p.id} : p     
            ))
        } else{
            const novoId = math.max(...produtos.map(p => p.id)) + 1
            setProdutos([...produtos, {...formData, id: novoId}])
        }
        fechaModal()
    }
    
    const excluirProduto = (id) = {
        if (confirm('tem certeza que deseja excluir este produto?')) {
            setProdutos(produtos.filter(p => p.id !== id))
        }
    }
    

    
}