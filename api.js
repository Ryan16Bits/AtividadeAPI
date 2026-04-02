//CPF
function limpa_formulário_cep() {
    document.getElementById('rua').value=("");
    document.getElementById('bairro').value=("");
    document.getElementById('cidade').value=("");
    document.getElementById('uf').value=("");
    }

function meu_callback(conteudo) {
    if (!("erro" in conteudo)) {
        document.getElementById('rua').value=(conteudo.logradouro);
        document.getElementById('bairro').value=(conteudo.bairro);
        document.getElementById('cidade').value=(conteudo.localidade);
        document.getElementById('uf').value=(conteudo.uf);
    }
    else {
        limpa_formulário_cep();
        alert("CEP não encontrado.");
    }
}
        
function pesquisacep(valor) {

    var cep = valor.replace(/\D/g, '');

    if (cep != "") {

        var validacep = /^[0-9]{8}$/;

        if(validacep.test(cep)) {

            document.getElementById('rua').value="...";
            document.getElementById('bairro').value="...";
            document.getElementById('cidade').value="...";
            document.getElementById('uf').value="...";

            var script = document.createElement('script');

            script.src = 'https://viacep.com.br/ws/'+ cep + '/json/?callback=meu_callback';

            document.body.appendChild(script);

        }
        else {
            limpa_formulário_cep();
            alert("Formato de CEP inválido.");
        }
    }
    else {
        limpa_formulário_cep();
    }
};

document.getElementById("cnpj").addEventListener("blur", function() {

	let cnpj = this.value.replace(/\D/g,'');
	
	if (cnpj.length != 14) {
		alert("CNPJ inválido");
		return;
	}
	
	fetch("https://brasilapi.com.br/api/cnpj/v1/" + cnpj + "/json/")
    .then(response => response.json())
	.then(dados => {
		
		if (dados.erro) {
			alert("CNPJ não encontrado");
			return;
		}
		
		document.getElementById("nome").value = dados.razao_social;
		document.getElementById("situacao").value = dados.situacao_cadastral;
		document.getElementById("cidade").value = dados.municipio;
		document.getElementById("uf").value = dados.uf;
		
	})
	.catch(() => {
		alert("Erro ao buscar CNPJ");
	});
});

document.getElementById("ip").addEventListener("blur", function() {
	
	fetch("http://ip-api.com/json/" + ip)
    .then(response => response.json())
	.then(dados => {
		
		if (dados.erro) {
			alert("IP não encontrado");
			return;
		}
		
		document.getElementById("cidade").value = dados.city;
		document.getElementById("estado").value = dados.regionName;
		document.getElementById("pais").value = dados.country;
		
	})
	.catch(() => {
		alert("Erro ao buscar IP");
	});
});