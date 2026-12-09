import { Col, Container, Row } from 'react-bootstrap';

/** Render a Not Authorized page if the user enters a URL that they don't have authorization for. */
const NotAuthorized = ({ message }: { message?: string }) => (
  <main>
    <Container className="py-3">
      <Row className="justify-content-center">
        <Col xs={4} className="text-center">
          <h1>
            Not Authorized
          </h1>
          {message ? (<p>{message}</p>) : ''}
        </Col>
      </Row>
    </Container>
  </main>
);

export default NotAuthorized;
