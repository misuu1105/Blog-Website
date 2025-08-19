function renderPosts(posts, containerId) {
	if (!Array.isArray(posts) || typeof containerId !== 'string') {
		console.error('posts has to be an array and containerId has to be a string');
		return;
	}

	const postsContainer = document.getElementById(containerId);
	
	if (!postsContainer) {
		console.warn(`There is no element with the id ${containerId}`);
		return;
	}
	
	let html = '';
	posts.forEach(post => {
		html += `
			<a class="post" href="${post.pageLink}">
				<img src="${post.image}" alt="${post.alt}">
				<p>${post.title}</p>
			</a>
		`
	});
	
	postsContainer.innerHTML += html;
}

const posts = [
	{pageLink: 'brasovTrip.html', title: 'Trip to Brasov and Moeciu de Sus', image: 'Images/brasovTripPreview.jpg', alt: 'Photo of Moeciu'},
	{pageLink: 'mouseReview.html', title: 'A year with the Logitech MX Anywhere 3S', image: 'Images/mousePreview.jpg', alt: 'Mx anywhere 3s mouse'},
];

renderPosts(posts, 'posts-container');