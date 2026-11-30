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
			<Trusted /* container */ />
			<Clients /* container */ />
			<Industries /* container */ />
			<Projects /* container */ />
			<Author /* container */ />
			<Books /* container */ />
		</div>
	);
}

export default ClientsBooks;
