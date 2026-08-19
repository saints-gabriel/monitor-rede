export const Enum = ({ value, onChange }) => {
    return (
        <select name="status" id="status" value={value} className="p-[10px] rounded-sm w-[40%] border-[2px] border-black rounded-sm text-white" onChange={onChange}>
            <option className="bg-[#333333] rounded-sm" value="online">Online</option>
            <option className="bg-[#333333] rounded-sm" value="offline">Offline</option>
        </select>
    )
}