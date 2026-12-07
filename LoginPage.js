const token = sessionStorage.getItem('auth-token');

const response = await fetch(`${urlConfig.backendUrl}/api/auth/login`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
    },
    body: JSON.stringify({
        email,
        password,
    }),
});
