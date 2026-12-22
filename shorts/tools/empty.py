"""empty.py <finished mp4 or /tmp/look/film folder>...: list the moments of 1.6 s or more in which the picture area (y 560 to 1270) shows nothing but the ground.
thin.mjs counts the title too, so it misses a scene that waits for a word with only its title up."""
import subprocess,sys,numpy as np,concurrent.futures as cf,glob,os
def one(f):
    W,H=90,62
    b=subprocess.run(['ffmpeg','-v','error',*(['-framerate','2.5','-i',f+'/%04d.jpg'] if os.path.isdir(f) else ['-i',f]),'-an','-vf',f'fps=2.5,crop=1040:710:40:560,scale={W}:{H}:flags=area','-pix_fmt','gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(b,np.uint8).reshape(-1,H,W).astype(np.int16)
    e=(abs(np.diff(a,axis=2))>9).mean((1,2))
    s=[];run=0
    for i,v in enumerate(list(e)+[1]):
        if v<.006: run+=1
        else:
            if run>=4: s.append(f'{(i-run)/2.5:.1f}-{i/2.5:.1f}')
            run=0
    return os.path.basename(f.rstrip('/')).replace('.mp4',''),s
if __name__=='__main__':
    F=sys.argv[1:]
    with cf.ThreadPoolExecutor(4) as ex:
        for n,s in ex.map(one,F):
            if s: print(n,s,flush=True)
