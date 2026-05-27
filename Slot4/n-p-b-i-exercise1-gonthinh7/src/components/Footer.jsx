//Footer hiển thị thông tin bản quyền và liên kết đến trang chủ của tác giả (MSSV - Tên SV/ Email/ link github)


import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

function Footer({id, name, email, github}) {
    return(
        <Container fluid className="bg-light text-center py-3 mt-4">
            <Row>
                <Col>
                    <p>{name} - {id}</p>
                    <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
                    <p>GitHub: <a href={github} target="_blank" rel="noopener noreferrer">github.com/gonthinh7</a></p>
                </Col>
            </Row>
        </Container>    
        );
}

export default Footer;