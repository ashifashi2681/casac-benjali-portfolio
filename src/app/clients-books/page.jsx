import Author from "@/components/ClientsBooks/Author";
import Books from "@/components/ClientsBooks/Books";
import Clients from "@/components/ClientsBooks/Clients";
import Industries from "@/components/ClientsBooks/Industries";
import Projects from "@/components/ClientsBooks/Projects";
import Trusted from "@/components/ClientsBooks/Trusted";
import React from "react";

function ClientsBooks() {
	return (
		<div className="bg-purple-800">
			<Trusted /* title, desc, button, image */ />
			<Clients /* title, desc, button */ />
			<Industries /* title, desc, button */ />
			<Projects /* title, desc, button */ />
			<Author /* title, desc, button, image */ />
			<Books /* title, desc, button, image */ />
		</div>
	);
}

export default ClientsBooks;

