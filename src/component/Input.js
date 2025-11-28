import React from 'react';

const Input = ({name, placeholder, value, onChange, type="text"}) => {
    console.log('my input')
    return <input
        name={name}
        style={{ padding: 10, margin: 10, borderRadius: 10 }}
        placeholder={placeholder}
        value={value}
        type={type}
        onChange={onChange}
    />
}

export default Input;