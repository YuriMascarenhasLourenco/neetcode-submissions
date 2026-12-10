class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false
      let seen = new Map()
      for(let i =0; i<s.length;i++){
        seen= seen.set(s[i], (seen.get(s[i])||0) + 1)
      }
      for(let j=0; j<t.length; j++){
        if(seen.has(t[j])){
            seen.set(t[j], seen.get(t[j]) - 1)
            if(seen.get(t[j])===0) seen.delete(t[j]) 
        } else{
            return false
        }
      }
    return true
}
}