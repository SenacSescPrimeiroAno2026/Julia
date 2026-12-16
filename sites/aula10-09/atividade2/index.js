
		alert(`Estacionamento local`)
		
		// dados para cliente
		alert(`Valores por hora:\n Carro ------------------- R$7 \n Moto -------------------- R$4 \n Utilitário -------------- R$10\n 20% de desconto para clientes cadastrados que ficarão 8h ou mais! \n 5% de desconto para clientes que ficaram mais de 8h sem cupom! \n 10% de desconto para clientes que ficarão de 7 á 8horas! \n Se o veículo prmanecer durante a noite (apos as 22h) avera um acrécimo de R$20 `)

		//entrada
         alert("Insira seus dados para ingressar com o veículo:")
        let nome = prompt("Qual o nome do motorista?")
        let placa = prompt("Qual a placa do veículo?")
        let tipo = prompt("Qual o tipo do veículo? (responda com 'carro', 'moto' ou 'outro'.)")
        let horas = Number(prompt("Quantas horas o veículo permanecera no estacionamento? (responda só com o número)"))
        let cadastro = prompt("Possui cadastro no estacionamento? (sim ou não)")
        let cupom = prompt("Possui cupom para este estabelecimento? (sim ou não)")
        let noite = prompt("O veículo ficará durante a noite? (sim ou não)")
        let valor_dado = Number(prompt("Para caucularmos o troco, quanto irá dar (responda só o numero de reais). OBS: só aceitamos dinheiro."))


		//cauculos
		let tipon = Number
		let desconto = Number

		if (tipo == `carro`) {
			tipon = 7
		} else if (tipo == `moto`) {
			tipon = 4
		} else if (tipo == `outro`) {
			tipon = 10
		} else {
			alert(`Algo deu errado, tente atualizar a página e refazer`)
		}

		if (cadastro == `sim` && horas >= 8) {
			desconto = 15
		} else if (cupom == `sim`) {
			desconto = 10
		} else if (horas > 8) {
			desconto = 10
		} else {
			desconto = 0
		}

        if (horas <= 0) {
            alert(`Algo deu errado, tente atualizar a página e refazer`)
        }

		if (noite == `sim`) {
			let noiten = 25
		} else {
			let noiten = 0 
		}

		//subtotal

		let subtotal = tipon * horas

        //nota final

        alert (` Motorista: ${nome} \n Placa do veículo: ${placa} \n Tipo do veículo: ${tipo} \n Horas estacionadas: ${horas} \n ficou durante a noite: ${noite} \n valor das horas: R$${tipon} \n Desconto aplicado: ${desconto}% 
            \n Valor total a pagar: R$${subtotal - (subtotal * desconto / 100)} \n Valor dado: R$${valor_dado} \n Troco: R$${valor_dado - (subtotal - (subtotal * desconto / 100))}`)