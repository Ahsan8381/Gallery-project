## Live Demo

🔗 **Live Website:** https://ahsan8381.github.io/Gallery-project/

# React Image Gallery

A simple and responsive image gallery built with **React**, **Vite**, **Axios**, and **Tailwind CSS**. The application fetches random images from the Picsum API and displays them in a clean card layout with pagination support.

## Features

* Fetches images from the Picsum API
* Responsive card based layout
* Pagination with Previous and Next buttons
* Loading indicator while fetching data
* Built using React functional components and Hooks
* Fast development environment powered by Vite

## Technologies Used

* React
* Vite
* Axios
* Tailwind CSS
* JavaScript (ES6+)


## Project Structure

```
src/
│── components/
│   └── Card.jsx
│── App.jsx
│── main.jsx
│── index.css
```

## API Used

The application uses the free Picsum Photos API.

```
https://picsum.photos/v2/list
```

Example request:

```
https://picsum.photos/v2/list?page=1&limit=12
```

## How It Works

* The application fetches 12 images from the Picsum API.
* Images are displayed as cards.
* Clicking the **Next** button loads the next page of images.
* Clicking the **Previous** button loads the previous page.
* A loading message is displayed while new images are being fetched.

## Future Improvements

* Disable the Previous button on the first page.
* Infinite scrolling.
* Search images by author.
* Image modal with full screen preview.
* Skeleton loading animation.
* Error handling for failed API requests.


## Author

Mohd Ahsan

GitHub: https://github.com/Ahsan8381

## License

This project is licensed under the MIT License.
