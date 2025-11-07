import React from "react";
import { Card, Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const villans = [
  {
    image: "/HD-wallpaper-breaking-bad-tv-show-bryan-cranston-walter-white-jesse-pinkman-aaron-paul.jpg",
    title: "Breaking Bad",
    description:
      "If you don't know who I am, then maybe your best course is to tread lightly.",
  },
  {
    image: "reactt/public/b12ef6bc4969329dc36f157dae9d5749.jpg",
    title: "Residential Evil",
    description: "Don't Open That Door!.",
  },
  {
    image: "reactt/public/b565c0ee52ac9ed02d037b1eef945333.jpg",
    title: "Peaky Blinders",
    description: "Freshly baked bread, perfect for any meal.",
  },
  {
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    title: "Salad",
    description: "A healthy salad with a variety of fresh vegetables.",
  },
  {
    image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
    title: "Pizza",
    description: "A classic pizza topped with pepperoni and cheese.",
  },
];

function VillansCarousel() {
  return (
    <div className="container-fluid mt-4">
      {/* Carousel Section */}
      <Carousel>
        {villans.map((item, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100"
              src={item.image}
              alt={item.title}
              style={{ height: "400px", objectFit: "cover" }}
            />
            <Carousel.Caption className="text-white" style={{ marginTop: "100px" }}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Cards Section */}
      <div className="container-fluid mt-5 d-flex flex-wrap gap-4 justify-content-center">
        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="/img.jpg"
            style={{ height: "200px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>Card Title 1</Card.Title>
            <Card.Text>This is a description for Card 1.</Card.Text>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="/img.jpg"
            style={{ height: "200px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>Card Title 2</Card.Title>
            <Card.Text>This is a description for Card 2.</Card.Text>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="/img.jpg"
            style={{ height: "200px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>Card Title 3</Card.Title>
            <Card.Text>This is a description for Card 3.</Card.Text>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default VillansCarousel;
