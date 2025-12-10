document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('loginBtn').addEventListener('click', async function() {
        const isValidResult = await isValid();
    });
});





async function isValid()
{
    const username=document.querySelector('input[name="username"]').value.trim();
    const password=document.querySelector('input[name="password"]').value.trim();


    const test_1=/^[a-zA-Z0-9_]{5,20}$/
    const test_2=/^[a-zA-Z0-9_*]{6,16}$/

    let valid=true;
    if(!test_1.test(username))
    {
        window.alert("Invalid Username Form");
        valid=false;
        return false;
    }
    if(!test_2.test(password))
    {
        window.alert("Invalid Password Type");
        valid=false;
        return false;
    }
    try {
        const response = await fetch('/LoginAction', 
        {
            method: 'POST',
            headers: 
            {
                'Content-Type':'application/json'
            },
            body: JSON.stringify({username: username, password: password})
        });
        const data = await response.json();

        if (data.success) {
            window.alert("Log in successfully");
            if(!data.UserID)
            {
                window.alert("Data missing");
            }

            const src=`http://www.webprog.org:8080/discussion.html?UserID=${encodeURIComponent(data.UserID)}`;
            window.location.href=src;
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