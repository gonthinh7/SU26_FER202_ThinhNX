/* 
    Hiển thị thông tin của 1 piazza gồm id, name, price, description, imageUrl, orginalPrice,salePrice, tag
    Hiển thị của pizza trong 1 card, sử dụng react bootstrapp để tạo giao diện đẹp mắt
    CSS cho card để có nền sáng, chữ màu tối, và được căn giữa
*/

import React from 'react';
import { Button, Card, Badge } from 'react-bootstrap';

function Pizza({Pizza}) {
    return(
        <Card style={{ width: '18rem'}} className="mx-auto my-3">
            <Card.Img variant="top" src={Pizza.imageUrl} style={{height: "220px", objectFit: "cover"}} />
            <Badge bg="danger" 
            style={{ position: "absolute", top: "10px", right: "10px", padding: "8px 12px", fontSize: "0.8rem", borderRadius: "10px"}}>
                {Pizza.tag}
            </Badge>
            <Card.Body>
                <Card.Title>{Pizza.name}</Card.Title>
                <Card.Text style={{minHeight: "60px"}}>{Pizza.description}</Card.Text>
                <Card.Text>Price: ${Pizza.price}</Card.Text>
                {Pizza.salePrice && <Card.Text>Sale Price: ${Pizza.salePrice}</Card.Text>}
                <Button variant="secondary">Order Now</Button>
            </Card.Body>
        </Card>
        )
}

export default Pizza; 