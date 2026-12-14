<script>
  let selectedFile = $state(null);
  let imageUrl = $state('');
  let uploading = $state(false);
  let message = $state('');

  async function uploadPhoto() {
    if (!selectedFile) {
      message = 'Please select a photograph first.';
      return;
    }

    uploading = true;
    message = '';

    try {
      const formData = new FormData();
      formData.append('photo', selectedFile);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Upload failed.');
      }

      imageUrl = result.imageUrl;
      message = 'Photograph uploaded successfully!';
      selectedFile = null;

    } catch (error) {
      message = error.message;
    } finally {
      uploading = false;
    }
  }
</script>

<svelte:head>
  <title>Photografreak - Portfolio</title>
</svelte:head>

<h1>Photografreak - Portfolio</h1>

<nav>
  <a href="/">Logout</a> |
  <a href="/home">Home</a>
</nav>

<p>Welcome to my photography website!</p>

<section class="upload-section">
  <h2>Upload a photograph</h2>

  <input
    type="file"
    accept="image/jpeg,image/png,image/webp,image/gif"
    onchange={(event) => {
      selectedFile = event.currentTarget.files?.[0] ?? null;
    }}
  />

  <button
    onclick={uploadPhoto}
    disabled={uploading || !selectedFile}
  >
    {uploading ? 'Uploading...' : 'Upload Photo'}
  </button>

  {#if message}
    <p>{message}</p>
  {/if}
</section>

<section>
  <h2>My Photography</h2>

  {#if imageUrl}
    <div class="photo-card">
      <img src={imageUrl} alt="Uploaded photograph" />
    </div>
  {:else}
    <p>Your uploaded photographs will appear here.</p>
  {/if}
</section>



