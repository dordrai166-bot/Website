<!--=============== FONT AWESOME ===============-->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css" />

<h2>Settings</h2>
<div class="container">
  <div class="panel active">
    <div class="setting-title">
      <i class="fa-solid fa-user"></i>
      <h3>Account</h3>
    </div>
    <div class="setting-content">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati,
      tenetur hic sit non optio reprehenderit facilis odio consequatur
      doloremque, corrupti placeat architecto nostrum quas voluptate
      voluptatum recusandae consectetur. Ducimus, officia?
    </div>
  </div>
  <div class="panel">
    <div class="setting-title">
      <i class="fa-solid fa-bell"></i>
      <h3>Notifications</h3>
    </div>
    <div class="setting-content">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati,
      tenetur hic sit non optio reprehenderit facilis odio consequatur
      doloremque, corrupti placeat architecto nostrum quas voluptate
      voluptatum recusandae consectetur. Ducimus, officia?
    </div>
  </div>
  <div class="panel">
    <div class="setting-title">
      <i class="fa-solid fa-eye"></i>
      <h3>Appearance</h3>
    </div>
    <div class="setting-content">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati,
      tenetur hic sit non optio reprehenderit facilis odio consequatur
      doloremque, corrupti placeat architecto nostrum quas voluptate
      voluptatum recusandae consectetur. Ducimus, officia?
    </div>
  </div>
  <div class="panel">
    <div class="setting-title">
      <i class="fa-solid fa-lock"></i>
      <h3>Privacy & Security</h3>
    </div>
    <div class="setting-content">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati,
      tenetur hic sit non optio reprehenderit facilis odio consequatur
      doloremque, corrupti placeat architecto nostrum quas voluptate
      voluptatum recusandae consectetur. Ducimus, officia?
    </div>
  </div>
  <div class="panel">
    <div class="setting-title">
      <i class="fa-solid fa-earth-africa"></i>
      <h3>Language</h3>
    </div>
    <div class="setting-content">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati,
      tenetur hic sit non optio reprehenderit facilis odio consequatur
      doloremque, corrupti placeat architecto nostrum quas voluptate
      voluptatum recusandae consectetur. Ducimus, officia?
    </div>
  </div>
</div>

<script src="script.js"></script>
/*=============== GOOGLE FONTS ===============*/
@import url("https://fonts.googleapis.com/css2?family=Montserrat&family=Open+Sans&display=swap");

/*=============== VARIABLES ===============*/

:root {
  --light-grey: #eeeeee;
  --dark-grey: #6c6c75;
  --accent-color: rgb(185, 52, 134);
}

/*=============== BASE ===============*/

* {
  box-sizing: border-box;
  font-size: 16px;
}

body {
  font-family: "Montserrat", sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  margin: 0;
  background: var(--light-grey);
  color: var(--dark-grey);
}

h2 {
  font-size: 1.5rem;
}

.container {
  display: flex;
  flex-direction: column;
  height: 600px;
  max-width: 500px;
}

.panel {
  position: relative;
  border-radius: 20px;
  background: var(--light-grey);
  height: 48px;
  margin: 10px;
  box-shadow: -5px -5px 15px rgba(255, 255, 255, 0.8),
    5px 5px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: flex 0.5s linear;
  overflow: hidden;
}

.panel.active {
  flex-grow: 5;
}

.setting-title {
  display: flex;
  margin: 12px 20px;
}

.setting-title h3 {
  margin: 0 10px;
}

.panel.active .setting-title {
  color: var(--accent-color);
}

.setting-content {
  opacity: 0;
  margin: 16px 20px;
  line-height: 28px;
  transition: opacity 0.2s ease-in;
}

.panel.active .setting-content {
  opacity: 1;
  transition: opacity 0.2s ease-in 0.3s;
}

const panels = document.querySelectorAll(".panel");

function removeActiveClasses() {
  panels.forEach((panel) => {
    panel.classList.remove("active");
  });
}

panels.forEach((panel) => {
  panel.addEventListener("click", () => {
    if (panel.classList.contains("active")) {
      removeActiveClasses();
    } else {
      removeActiveClasses();
      panel.classList.add("active");
    }
  });
});

