function sendMail() {
    try {
        // Verificar se o EmailJS está carregado
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS não foi carregado corretamente');
        }

        // Validar campos obrigatórios
        const name = document.getElementById("name")?.value?.trim();
        const email = document.getElementById("email")?.value?.trim();
        const phone = document.getElementById("phone")?.value?.trim();
        
        if (!name || !email || !phone) {
            alert("Por favor, preencha todos os campos obrigatórios (Nome, Email, WhatsApp)");
            return;
        }

        var params = {
            name: name,
            email: email,
            phone: phone,
            subject: document.getElementById("subject")?.value?.trim() || "",
            message: document.getElementById("message")?.value?.trim() || "",
        };
    
        const serviceID = "service_w5g7ml6";
        const templateID = "template_al6i2zk";
    
        emailjs.send(serviceID, templateID, params)
        .then(res => {
            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("phone").value = "";
            document.getElementById("subject").value = "";
            document.getElementById("message").value = "";
            console.log(res);
            alert("Mensagem enviada com sucesso!");
        })
        .catch(err => {
            console.error("Erro ao enviar o email:", err);
            alert("Ocorreu um erro ao enviar a mensagem. Verifique sua conexão e tente novamente.");
        });
    } catch (error) {
        console.error("Erro na função sendMail:", error);
        alert("Erro interno. Por favor, recarregue a página e tente novamente.");
    }
}
  
  