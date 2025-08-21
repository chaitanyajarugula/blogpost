export function CreatePost() {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div>
        <label htmlFor='post-title'>title:</label>
        <input type='text' name='post-title' id='post-title' />
      </div>
      <br />
      <div>
        <label htmlFor='post-author'>author:</label>
        <input type='text' name='post-author' id='post-author' />
      </div>
      <br />
      <div>
        <label htmlFor='post-content'>content</label>
        <textarea />
      </div>
      <br />
      <br />
      <input type='submit' value='Create' />
    </form>
  )
}
