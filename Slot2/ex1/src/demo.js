let chao = (id, name) => console.log("Xin chao " + name + " ma so " + id)

let person = {
    id: 1,
    name: "Thinh"
}

let chao2 = (id,name) => alert(`Xin chao + ${person.name} + ma so : ${person.id}` )

chao(person.id, person.name);
chao2(person.id, person.name);

export default chao;