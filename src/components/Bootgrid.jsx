
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';

function Bootgrid() {
  return (
    <Container className={`bg-dark text-white p-4 `}>
      <Row>
        <Col>Header</Col>
        <Col>Second</Col>
        <Col>Third</Col>
      </Row>
      <Row>
        <Col sm={8}>Fourth</Col>
        <Col>Fifth</Col>
      </Row>
    </Container>
  )
}


export default Bootgrid
