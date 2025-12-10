let page=1;
let isEnd=false;
let currentID="";
document.addEventListener('DOMContentLoaded',async function() {
    currentID=new URLSearchParams(window.location.search).get('UserID');
    await getPost(page);
    document.getElementById('submit').addEventListener('click', async function() 
    {
        await submit();
    });
    document.getElementById('pre').addEventListener('click', async function() 
    {
        await Up();
    });
    document.getElementById('next').addEventListener('click', async function() 
    {
        await Down();
    });

});


function getUserID()
{
    const user=new URLSearchParams(window.location.search);
    return user.get('UserID');
}

async function submit()
{
    const content=document.getElementById('post').value;
    const user=getUserID();

    if(user==null)
    {
        console.log("Error");
    }

    if(content==="")
    {
        window.alert("Content can not be empty");
        return;
    }

    const response=await fetch('/SubmitPost',
        {
            method: 'POST',
            headers:
            {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({UserID: user,post: content}),
        }
    )

    const data= await response.json();

    window.alert(data.message);

    document.getElementById('post').value = '';
    getPost(page);
    
    
}

async function getPost(page)
{
    const postContainer = document.querySelector('.post');
    postContainer.innerHTML='';
    for (let index = 0; index < 5; index++) 
    {
        try 
        {
            const response = await fetch
            (
                '/PrintPost',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type':'application/json; charset=UTF-8'
                    },
                    body: JSON.stringify({page: page, number: index})
                }
            );
            const data = await response.json();
            if (!data.Have) 
            {
                isEnd=true;
                break;
            }
            else
            {
                let number=await getLikes(data.PostID);
                let GenderClass=getColor(data.Gender);
                postContainer.insertAdjacentHTML('beforeend', `
                    <div class="post-item" data-post-id=${data.PostID} id="poster"> 
                        <p id="user"><img src="./Images/User.png" id="a"><span id="b">${data.User_Name}</span></p>
                        <p id="introduction"><span class="description">${data.Description}</span> <span class=${GenderClass}>${data.Gender}</span></p>
                        <p id="content">${data.Content}</p>
                        <p id="date">Post on ${data.Date}</p>
                        <div id="last">
                        <button class="Like-btn" id="c">${number} People Likes</button>
                        <button class="Delete-btn" id="d">Delete</button>
                        </div>
                        <br />
                    </div>
                    <br />
                `);
            }
        } catch (error) 
        {
            window.alert("Error");
        }

    }
    document.getElementById("pageNumber").innerText=`${page}`;

    likeButton();
    DeleteButton();
}

async function getLikes(ID)
{
    try 
    {
        const response = await fetch
        (
            '/GetLikes',
            {
                method: 'POST',
                headers: {
                    'Content-Type':'application/json; charset=UTF-8'
                },
                body: JSON.stringify({"PostID":ID})
            }
        ); 
        const data=await response.json();
        return data.Likes;
    } catch (error) 
    {
        window.alert("Error In Getting Likes");
        return -1;
    }


}

async function likeButton()
{
    const likeButtons=document.querySelectorAll('.Like-btn');
    likeButtons.forEach(button => 
    {
        button.addEventListener('click', async function()
        {
            const postItem = this.closest('.post-item');
            const postID=postItem.getAttribute('data-post-id');
            await doLikes(postID,button);
        }
    )
    }
    )
}

async function doLikes(postID,button)
{
    try 
    {
        const response=await fetch('/DoLike',
            {
                method: 'POST',
                headers: 
                {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: JSON.stringify({PostID: postID, UserID: currentID})
            }
        )
        const data=await response.json();
        if (!data.success) 
        {
            window.alert(data.message);
        }
        else
        {
            const currentLikes=parseInt(button.textContent);
            button.textContent=`${currentLikes+1} Peoples Likes`
        }
    } catch (error) 
    {
        window.alert("Error in Liking this post")
    }

}

async function DeleteButton()
{
    const deleteButton = document.querySelectorAll('.Delete-btn');
    deleteButton.forEach(button =>
    {
        button.addEventListener('click', async function()        
    {
        const postItem = this.closest('.post-item');
        const postID=postItem.getAttribute('data-post-id');
        await Delete(postID);
    })
    }
    )
}

async function Delete(PostID)
{
    if (window.confirm("Are you sure you want to delete this post?")) 
    {
        try 
        {
            const response = await fetch('/DeleteAction',
                {
                    method: 'POST',
                    headers: 
                    {
                        'Content-Type': 'application/json; charset=UTF-8'
                    },
                    body: JSON.stringify({PostID: PostID, UserID: currentID}) 
                }

            );
            const data=await response.json();
            window.alert(data.message);
        } catch (error) 
        {
            window.alert("Undetected Error");
        }
        getPost(page);
    }
}

async function Up()
{
    if(page===1)
    {
        window.alert("It is already on the first page");
        return;
    }
    else
    {
        page--;
        await getPost(page);
    }
}

async function Down()
{
    if (isEnd) 
    {
        window.alert("It is already on the last page");
        return;
    }
    else
    {
        page++;
        await getPost(page);
    }
}

function getColor(b)
{
    let a='';
    if (b==="Male") 
    {
        a='gender-male';
    }
    else if(b==='Female')
    {
        a='gender-female';
    }
    else
    {
        a='gender-others';
    }

    return a

}