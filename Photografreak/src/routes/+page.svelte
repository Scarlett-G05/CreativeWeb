<script>
  let username = $state('');
  let password = $state('');
  let loggedIn = $state(false);

  function login() {
    if (username && password) {
      loggedIn = true;
    }
  }

  function register() {
    if (username && password) {
      alert('Registration successful!');
    }
  }
</script>

<h1>Photografreak</h1>

{#if !loggedIn}
  <div>
    <input placeholder="Username" bind:value={username} />
    <input placeholder="Password" type="password" bind:value={password} />

    <button onclick={login}>Login</button>
    <button onclick={register}>Register</button>

    <p>
      Hello! This is my work so far, it's very bare bones
      but I've made some drafts of what my website will
      look like.
    </p>
  </div>
{:else}
  <nav>
    <a href="/home">Home</a> |
    <a href="/portfolio">Portfolio</a> |
    <button onclick={loggedIn = false}>Logout</button>
  </nav>

  <p>Welcome, {username}!</p>
{/if}




  

  
  


