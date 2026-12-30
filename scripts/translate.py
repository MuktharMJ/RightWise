import sys,json,re,os,time
import sentencepiece as sp,ctranslate2 as ct
from indicnlp.transliterate.unicode_transliterate import UnicodeIndicTransliterator as U
tags=dict(zip('hi kn ta te bn mr gu ml pa ur or as ne mai kok sa sd ks brx doi mni sat'.split(),'hin_Deva kan_Knda tam_Taml tel_Telu ben_Beng mar_Deva guj_Gujr mal_Mlym pan_Guru urd_Arab ory_Orya asm_Beng npi_Deva mai_Deva gom_Deva san_Deva snd_Arab kas_Arab brx_Deva doi_Deva mni_Beng sat_Olck'.split()))
os.chdir(os.environ['RIGHTWISE_MODEL'])
src=sp.SentencePieceProcessor(model_file='model.SRC')
tgt=sp.SentencePieceProcessor(model_file='model.TGT')
model=ct.Translator('.',compute_type='int8',inter_threads=1,intra_threads=2)
def adjust(v,lang):
 if lang in 'kn ta te bn gu ml pa or as mni'.split():
  v=U.transliterate(v,'hi','bn' if lang in ('as','mni') else lang)
  if lang=='as':v=v.replace('র','ৰ')
 return v

body=json.load(sys.stdin)
lang=body["lang"]
inputs=[["eng_Latn",tags[lang]]+src.encode(s,out_type=str) for s in body["lines"]]
out=model.translate_batch(inputs,max_batch_size=12,beam_size=2,max_decoding_length=150,no_repeat_ngram_size=4)
print(json.dumps([adjust(tgt.decode(r.hypotheses[0]),lang) for r in out]))
