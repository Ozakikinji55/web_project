document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('forgetBtn').addEventListener('click', async function() {
        await findPassword();
    });
});





async function findPassword()
{
    const username=document.querySelector('input[name="username"]').value.trim();
    const answer=document.querySelector('input[name="answer"]').value.trim();
    const question=parseInt(document.querySelector('select[name="question"]').value, 10);


    try {
        const response = await fetch('/ForgetPassword', 
        {
            method: 'POST',
            headers: 
            {
                'Content-Type':'application/json'
            },
            body: JSON.stringify({username: username, answer: answer, question:question})
        });
        const data = await response.json();
        window.alert(data.message);
        if (data.success) 
            {
            const src=`http://www.webprog.org:8080/login.html`;
            window.location.href=src;
            return true; 
        } else {
            return false;
        }
    } catch (error) {
        console.error("Error:", error);
        window.alert("Network or server error");
        return false;
    }

}