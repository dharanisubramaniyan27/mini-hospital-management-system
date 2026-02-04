@echo off
echo Resetting MySQL Password to 'root@123'...
net stop MySQL80
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqld.exe" --defaults-file="C:\ProgramData\MySQL\MySQL Server 8.0\my.ini" --init-file="c:\Users\dhara\code\mini-hospital-management-system\mysql-init.txt" --console --shared-memory
echo Starting MySQL80 service...
net start MySQL80
echo Password reset complete! Please try running the backend now.
pause
