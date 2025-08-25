$headers = @{"X-Custom-Header"="proxy-request"}
Invoke-WebRequest -Uri "http://localhost:5000/api/bugs/network" -Method GET -Headers $headers