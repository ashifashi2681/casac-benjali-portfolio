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
			<Trusted /* title, desc */ />
			<Clients /* title, desc */ />
			<Industries /* title, desc */ />
			<Projects /* title, desc */ />
			<Author /* title, desc */ />
			<Books /* title, desc */ />
		</div>
	);
}

export default ClientsBooks;
