
function _generatePostFromJSON(json, htmlContent) {
	const post = document.createElement("post");
	post.className = "filterable";
	post.id = "topic-" + json.topic;
	document.getElementById("filterablesContainer").appendChild(post);

	post.innerHTML = `
        <div class="postbar">
          <h2 class="postbar-icon" onclick="toggleCollapse( this )">` + json.icon + `</h2>
          <p class="postbar-cat" onclick="toggleCollapse( this )">` + json.date + `</p>
          <h2 class="postbar-title" onclick="toggleCollapse( this )">` + json.title + `</h2>
          <div class="postbar-ctrls">
            <img src="index_files/ui/collapse-closed.png" class="postbar-ctrl" onclick="toggleCollapse( this )">
            <img src="index_files/ui/close-button.png" class="postbar-ctrl" onclick="hidePost( this )">
          </div>
        </div>
	`;

	// const postbar = document.createElement("div");
	// postbar.className = "postbar";
	// post.appendChild(postbar);

	// const postIcon = document.createElement("h2");
	// postIcon.className = "postbar-icon";
	// postIcon.onclick = function() {
	// 	toggleCollapse(this);
	// };
	// postIcon.textContent = json.icon;
	// postbar.appendChild(postIcon);

	// const postCat = document.createElement("p");
	// postCat.className = "postbar-cat";
	// postCat.onclick = function() { toggleCollapse(this); };
	// postCat.textContent = json.date;
	// postbar.appendChild(postCat);

	// const postTitle = document.createElement("h2");
	// postTitle.className = "postbar-title";
	// postTitle.onclick = function() { toggleCollapse(this); };
	// postTitle.textContent = json.title;
	// postbar.appendChild(postTitle);

	// const postbarCtrls = document.createElement("div")
	// postbarCtrls.className = "postbar-ctrls";
	// postbar.appendChild(postbarCtrls);

	// const postbarCtrlCollapse = document.createElement("img");
	// postbarCtrlCollapse.src = "/index_files/ui/collapse-closed.png";
	// postbarCtrlCollapse.className = "postbar-ctrl";
	// postbarCtrlCollapse.onclick = function() { toggleCollapse(this); };
	// postbarCtrls.appendChild(postbarCtrlCollapse);

	// const postbarCtrlClose = document.createElement("img");
	// postbarCtrlClose.src = "/index_files/ui/close-button.png";
	// postbarCtrlClose.className = "postbar-ctrl";
	// postbarCtrlClose.onclick = function() { hidePost(this); };
	// postbarCtrls.appendChild(postbarCtrlClose);

	const postContent = document.createElement("post-content");
	postContent.style = "display: none";
	post.appendChild(postContent);

	if (htmlContent) {
		postContent.innerHTML = "<hr><br>" + htmlContent;
	}
	postContent.appendChild(document.createElement("br"));
	postContent.appendChild(document.createElement("hr"));

	const [day, month, year] = json.date.split("/");
	const date = new Date(year, month - 1, day); // month is 0-indexed
	const dateFormatted = date.toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric"
	}).toLowerCase();

	const postMetadataSpacing = document.createElement("post-half");
	postContent.appendChild(postMetadataSpacing);
	const postMetadata = document.createElement("post-half");
	postMetadata.innerHTML = `
		<p align="right">
			<img src="index_files/icon-064.png">
			<br>
			posted on ` + dateFormatted + `
			<br>
			✉️ <a href="mailto:daniel@meyer.games?subject=RE: ` + json.title + `">reply to this post</a>
		</p>
	`
	postContent.appendChild(postMetadata);
}

function generatePosts() {
	fetch('/blog/index.json')
	.then(res => res.json())
	.then(index => {
		const promises = index.posts.map(entry => {
			const jsonPath = `/blog/${entry.file}`;
			const htmlPath = `/blog/${entry.file.replace('.json', '.html')}`;
			return Promise.all([
		fetch(jsonPath).then(r => r.json()),
			fetch(htmlPath).then(r => r.ok ? r.text() : null)
			]);
		});
		return Promise.all(promises);
	})
	.then(posts => {
		posts.forEach(([post, htmlContent]) => {
			_generatePostFromJSON(post, htmlContent);
		});
      	toggleCollapse(document.querySelector('post.filterable'));
	})
	.catch(err => console.error('Error loading posts:', err));
}
