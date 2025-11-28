import React, { memo } from 'react';

const Input = ({name, placeholder, value, onChange, type="text"}) => {
    console.log('input rendering');
    
    return <input
        name={name}
        style={{ padding: 10, margin: 10, borderRadius: 10 }}
        placeholder={placeholder}
        type={type}
        value={value}
        onChange={onChange}
    />
}

export default memo(Input);