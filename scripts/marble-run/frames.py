exec(open('scene.py').read());import os
W=os.getcwd()+'/r2';os.makedirs(W,exist_ok=True)
def go(n,i,N,m):
    f=f'{W}/{n}{i:03d}.png'
    if not os.path.exists(f):print(n,i,shot(f,5*i/(N-1),m),flush=True)
for st in(12,4,2,1):
    for i in list(range(0,96,st))+[95]:go('d',i,96,False)
    for i in list(range(0,48,st))+[47]:go('m',i,48,True)
print('## FATTO')
