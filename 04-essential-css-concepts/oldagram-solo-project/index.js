const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const postsContainer = document.getElementById("posts-container")

postsContainer.innerHTML =  posts.map(function(post) { return `
        <section class="main-content">
                        <div class="main-content-user">
                            <img class="user-img" src="${post.avatar}" alt="${post.name} portre">
                            <div class="user-info">
                                <p class="bold-text">${post.name}</p>
                                <p class="user-location">Z${post.location}</p>
                            </div>
                        </div>
                        <img src="${post.post}" alt="${post.name}'s post" class="post-img">
                        <div class="main-bottom-part">
                            <div class="social-links">
                                <a href="#"><img src="images/icon-heart.png" alt="heart icon"></a>
                                <a href="#"><img src="images/icon-comment.png" alt="comment icon"></a>
                                <a href="#"><img src="images/icon-dm.png" alt="dm icon"></a>
                            </div>
                            <p class="bold-text">${post.likes} likes</p>
                            <p class="comment"><span class="bold-text">${post.username}</span> ${post.comment}</p>
                    </div>
                    </section>

`
}).join("")