import React from "react";
import Pizza from "./Pizza";
import pizzas from "../data/PizzaList";
import { Col, Container, Row } from "react-bootstrap";

function PizzaList() {
  return (
    <Container>
      <Row>
        {pizzas.map((pizza) => (
          <Col md={3} key={pizza.id}>
            <Pizza Pizza={pizza} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PizzaList;