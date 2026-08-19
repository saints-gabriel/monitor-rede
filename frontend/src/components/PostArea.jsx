import axios from "axios";
import { useState } from "react";

import { Button } from "./Button.jsx"
import { Input } from "./Input.jsx"
import { Container } from "./Container.jsx"
import { Enum } from "./Enum.jsx";

import { dispositivos } from "../../../data/dispositivos.js";

export const PostArea = () => {
    const [conteudo, setConteudo] = useState('Ao criar o dispositivo, as informações aparecem aqui');
    const [nome, setNome] = useState('');
    const [tipo, setTipo] = useState('');
    const [status, setStatus] = useState('online');
    const [ip, setIp] = useState('');

    const postItem = async () => {
        try {
            const id = dispositivos.length + 1
            const { data } = await axios.post('http://localhost:3600/dispositivos', {
                id,
                nome,
                tipo,
                status,
                ipAddress: ip,
            });

            setConteudo(JSON.stringify(data, null, 2));
        } catch (error) {
            setConteudo(error.response?.data?.erro || 'Não foi possível criar o dispositivo');
        }
    }
    return (
        <div className='mx-[25%] flex flex-col justify-start px-[10%] bg-[#555555] rounded-sm'>
            <h1 className="text-[140%]">/POST de Dispositivos</h1>
            <Input innertxt='Insira aqui o Nome do Dispositivo' type='text' value={nome} onChange={(e) => setNome(e.target.value)}/>
            <Input innertxt='Insira aqui o Tipo do Dispositivo' type='text' value={tipo} onChange={(e) => setTipo(e.target.value)} />
            <Enum value={status} onChange={(e) => setStatus(e.target.value)} />
            <Input innertxt='Insira aqui o IP do Dispositivo' type='text' value={ip} onChange={(e) => setIp(e.target.value)} />
            <Button text='Criar Dispositivo' func={postItem}/>
            <Container text={conteudo}/>
        </div>
    )
}