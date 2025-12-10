document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('SignUpAction').addEventListener('click', async function(e) {
        e.preventDefault();
        const isValidResult = await isValid();
        if (isValidResult) {
            window.location.href = 'login.html';
        }
    });
});





async function isValid()
{
    const username=document.querySelector('input[name="username"]').value.trim();
    const password_1=document.querySelector('input[name="password_1"]').value.trim();
    const password_2=document.querySelector('input[name="password_2"]').value.trim();
    const nickname=document.querySelector('input[name="nickname"]').value.trim();
    const sex=parseInt(document.querySelector('input[name="sex"]:checked').value,10);
    const question=parseInt(document.querySelector('select[name="question"]').value,10);
    const answer=document.querySelector('input[name="answer"]').value.trim();
    const description=document.querySelector('textarea[name="description"]').value.trim();



    const test_1=/^[a-zA-Z0-9_]{5,20}$/
    const test_2=/^[a-zA-Z0-9_*]{6,16}$/

    const message=document.getElementById('message');

    let valid=true;
    if(!test_1.test(username))
    {
        message.textContent="Username should be in 5-20 words, with only characters, numbers and \"_\"";
        valid=false;
        return false;
    }
    if(!test_2.test(password_1))
    {
        message.textContent="Password should be in 6-16 words, with only characters, numbers and \"_\",\"*\"";
        valid=false;
        return false;
    }
    if(password_1!==password_2)
    {
        message.textContent="The Password must be same";
        valid=false;
        return false;
    }

    if(nickname==="")
    {
        message.textContent="Nickname can not be empty";
        valid=false;
        return false;
    }

    if(nickname.length>20)
    {
        message.textContent="Your nick name should be in 20 characters";
        valid=false;
        return false;
    }

    if (description.length>100) 
    {
        window.alert("Too Long for your description");
        valid=false;
        return false;
    }


    try {
        const response = await fetch('/SignUpAction', 
        {
            method: 'POST',
            headers: 
            {
                'Content-Type':'application/json'
            },
            body: JSON.stringify({username: username,nickname:nickname, password: password_1,gender:sex,answer:answer,description:description,question:question})
        });
        const data = await response.json();

        if (data.success) {
            window.alert("Sign Up Successfully");
            return true; 
        } else {
            window.alert(data.message);
            return false;
        }
    } catch (error) {
        console.error("Error:", error);
        window.alert("Network or server error");
        return false;
    }

}