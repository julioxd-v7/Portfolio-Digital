import { useId } from "react";
import styles from "./sun.module.css";

const rays = [-163, -125, -88, -47, -5, 35, 76, 116, 157];

const eyes = [
  "M87 142 Q104 123 137 131 Q134 152 108 158 Q92 160 87 142Z",
  "M177 128 Q201 109 231 120 Q227 140 203 144 Q186 145 177 128Z",
];

const grin = "M76 179 Q153 186 245 151 C251 186 238 217 216 232 C188 252 133 260 101 232 Q76 212 76 179Z";
const laugh = "M76 178 Q162 193 245 151 C257 197 236 241 206 251 C156 274 106 255 86 222 Q75 204 76 178Z";
const slackMouth = "M88 226 C97 197 118 178 152 173 C182 169 215 179 231 204 Q237 214 232 222 C199 207 171 203 145 205 Q111 207 88 226Z";

export default function SunCharacter() {
  const id = useId();
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg className={styles.character} viewBox="0 0 320 320" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-face`} cx=".32" cy=".25" r=".84">
          <stop stopColor="#fff4aa" />
          <stop offset=".43" stopColor="#ffc32d" />
          <stop offset=".74" stopColor="#d06710" />
          <stop offset="1" stopColor="#602808" />
        </radialGradient>
        <linearGradient id={`${id}-ray`} x1="0" y1=".2" x2=".8" y2="1">
          <stop stopColor="#fff08e" />
          <stop offset=".38" stopColor="#ffbc2e" />
          <stop offset=".68" stopColor="#e47b20" />
          <stop offset="1" stopColor="#783909" />
        </linearGradient>
        <linearGradient id={`${id}-nose`} x1="0" x2="1" y1=".3" y2=".55">
          <stop stopColor="#9a6439" />
          <stop offset=".57" stopColor="#543422" />
          <stop offset="1" stopColor="#2b1b16" />
        </linearGradient>
        <linearGradient id={`${id}-teeth`} x2="0" y2="1">
          <stop stopColor="#fffce7" />
          <stop offset=".56" stopColor="#f6f4ef" />
          <stop offset="1" stopColor="#81776d" />
        </linearGradient>
        <clipPath id={`${id}-eye-0`}><path d={eyes[0]} /></clipPath>
        <clipPath id={`${id}-eye-1`}><path d={eyes[1]} /></clipPath>
        <clipPath id={`${id}-grin`}><path d={grin} /></clipPath>
        <clipPath id={`${id}-laugh`}><path d={laugh} /></clipPath>
        <clipPath id={`${id}-slack`}><path d={slackMouth} /></clipPath>
      </defs>

      <g stroke="#21130e" strokeWidth="4.3" strokeLinejoin="round">
        {rays.map((angle, index) => (
          <g key={angle} transform={`rotate(${angle} 160 160)`}>
            <path d={index % 2 ? "M136 80 Q139 54 156 15 Q173 44 182 80Z" : "M137 80 Q148 47 171 13 Q173 44 187 80Z"} fill={ref("ray")} />
            <path d="M146 55 Q157 51 169 54 M142 67 Q155 62 178 65 M151 44 Q159 42 165 44" fill="none" stroke="#794119" strokeWidth="1.5" strokeLinecap="round" opacity=".73" />
          </g>
        ))}

        <path d="M157 57 C212 48 248 80 263 126 C282 190 245 252 190 267 C137 284 76 258 61 207 C44 151 71 74 157 57Z" fill={ref("face")} />
        <path d="M65 207 C88 253 134 264 181 251 C218 242 250 215 262 174 C262 217 226 257 188 267 C137 280 82 257 65 207Z" fill="#a84d16" opacity=".58" stroke="none" />
        <path d="M79 128 Q105 73 165 68 Q124 82 104 106Z M207 78 Q240 91 253 119 Q237 101 218 97Z" fill="#ffe677" opacity=".6" stroke="none" />
        <path d="M73 170 Q83 157 94 159 M81 168 L87 164 M227 152 Q244 147 251 155 M232 158 L242 155 M101 244 Q110 250 119 251 M197 251 Q213 247 220 241" fill="none" stroke="#9d5017" strokeWidth="2.1" strokeLinecap="round" />

        <path d="M82 155q8-12 19-16m-17 21q10-9 15-10m111-14q16-1 26 7m-23-2q11 1 17 7" fill="none" stroke="#8c420f" strokeWidth="2.4" strokeLinecap="round"/>
        {eyes.map((shape, index) => (
          <g key={shape} className={styles.eye}>
            <path d={shape} fill="#1c1412" />
            <g clipPath={ref(`eye-${index}`)} stroke="none">
              <g className={styles.pupil}>
                <ellipse cx={index ? 204 : 110} cy={index ? 129 : 144} rx="7.4" ry="7" fill="#fffbec" />
                <circle cx={index ? 205 : 111} cy={index ? 129 : 144} r="2.6" fill="#1a1411" />
              </g>
            </g>
          </g>
        ))}
        <g className={styles.brows}>
          <path d="M84 143 C89 130 108 113 137 115 L143 128 Q111 128 92 146Z" fill="#f9ab25" />
          <path d="M173 127 Q194 102 223 111 L237 117 Q205 116 181 133Z" fill="#fbb82b" />
          <path d="M91 135 Q108 122 130 120 M188 120 Q208 111 222 115" fill="none" stroke="#ffe173" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g className={styles.grin}>
          <path d={grin} fill="#1d1413" />
          <g clipPath={ref("grin")}>
            <path d="M70 175 Q159 183 249 147 L245 190 C210 222 126 241 86 214Z" fill={ref("teeth")} strokeWidth="3" />
            <path d="M87 213 C135 234 207 208 245 190 L230 237 L91 260Z" fill={ref("teeth")} strokeWidth="3" />
            <path d="M96 179 Q95 204 106 220 L108 240 M121 181 Q123 209 134 226 L140 250 M153 177 Q159 201 167 220 L174 249 M183 169 Q193 192 199 211 L209 241 M210 160 Q221 178 225 201 L233 224 M230 153 Q243 175 241 193" fill="none" strokeWidth="2.6" />
          </g>
          <path d={grin} fill="none" />
        </g>

        <g className={styles.laugh}>
          <path d={laugh} fill="#211416" />
          <g clipPath={ref("laugh")}>
            <path d="M115 257 Q134 222 167 235 Q195 226 218 255 L221 270H115Z" fill="#b34c49" strokeWidth="2.6" />
            <path d="M74 172 Q167 187 249 146 L251 178 C209 215 126 231 79 204Z M81 227 Q99 228 110 244 Q127 244 137 252 Q157 247 169 254 Q186 247 198 251 Q212 239 232 235 L221 267 L100 278Z" fill={ref("teeth")} strokeWidth="3" />
            <path d="M99 175 Q93 196 105 214 M129 181 Q129 205 138 221 M161 177 Q165 201 174 217 M190 169 Q199 187 206 205 M217 159 Q229 177 232 194 M110 242 L106 254 M137 252 L137 265 M169 253 L171 269 M198 251 L205 265" fill="none" strokeWidth="2.6" />
          </g>
          <path d={laugh} fill="none" />
        </g>

        <g className={styles.surprise}>
          <path d="M141 209 Q153 191 178 193 Q194 195 193 212 Q190 232 167 235 Q146 235 141 219Z" fill="#241719" />
          <path d="M147 216 Q155 213 169 215 Q181 209 187 212 Q184 229 165 230 Q152 229 147 222Z" fill="#b34c49" stroke="none" />
        </g>

        <g className={styles.sleepFace}>
          <g className={styles.sleepLids}>
            <path d="M87 138 Q111 151 136 127 Q130 151 109 153 Q94 154 87 138Z M180 118 Q200 130 229 116 Q219 136 199 135 Q186 133 180 118Z" fill="#352119" strokeWidth="2.6" />
            <path d="M90 134 Q111 140 131 126 M183 114 Q204 122 223 111" fill="none" stroke="#ffda71" strokeWidth="2.8" />
            <g className={styles.peek} stroke="none">
              <ellipse cx="112" cy="145" rx="8" ry="4" fill="ivory" />
              <circle cx="115" cy="145" r="2.8" fill="#29190e" />
              <path d="M206 88q8 5 8 13m4-11q-4 8-2 13m3 4q7-3 12 0" fill="none" stroke="#a93818" strokeWidth="3.5" strokeLinecap="round"/>
            </g>
          </g>
          <path d={slackMouth} fill="#342021" />
          <g clipPath={ref("slack")} strokeWidth="2.2">
            <path d="M84 214 Q102 164 152 164 Q214 158 238 201 Q222 198 213 199 Q198 192 189 196 Q173 189 162 194 Q145 190 135 197 Q119 195 110 205 Q96 203 84 220Z" fill={ref("teeth")} />
            <path d="M95 227 Q104 211 118 211 Q126 201 140 204 Q150 197 164 201 Q174 196 189 204 Q206 200 215 211 Q228 208 236 218 L238 233Z" fill={ref("teeth")} />
            <path d="M111 185 Q105 193 110 205 M136 174 Q129 184 135 197 M161 168 Q156 183 162 194 M187 170 Q184 185 189 196 M210 177 Q207 187 213 199 M120 210 L119 216 M141 204 L141 211 M165 201 L165 208 M189 204 L189 212" fill="none" />
          </g>
          <path d={slackMouth} fill="none" strokeWidth="2.8" />
          <path d="M88 217 Q82 228 87 233 M237 208 Q243 216 239 225" fill="none" stroke="#97521e" strokeWidth="2" />
          <g className={styles.drool}>
            <path d="M189 208 Q194 206 201 208 Q209 208 213 211 C220 217 217 230 217 241 L216 260 Q216 271 211 269 Q207 267 209 257 L209 228 Q209 216 204 216 Q200 216 201 225 L201 234 Q201 241 197 241 Q193 240 194 233 L193 220 Q193 214 189 213Z" fill="#f6edda" stroke="#c3a98f" strokeWidth="1.5" />
            <path d="M213 220 Q215 234 213 251" fill="none" stroke="#fffdf0" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>
        <path d="M140 158 Q135 133 144 103 Q150 73 161 41 Q165 34 169 45 C174 79 186 118 188 145 Q187 159 164 165 Q147 167 140 158Z" fill={ref("nose")} />
        <path d="M146 150 Q162 156 182 143 M144 137 Q161 141 181 131 M147 121 Q162 125 177 115 M150 104 Q162 108 173 100 M155 84 Q163 87 170 81 M158 67 Q163 69 168 65" fill="none" stroke="#342117" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M150 144 Q147 126 154 103 Q159 82 161 72" fill="none" stroke="#b48658" strokeWidth="1.9" opacity=".7" strokeLinecap="round" />
        <path d="M152 119Q154 90 163 58" fill="none" stroke="#e6b777" opacity=".72" strokeWidth="2.4"/>
      </g>
    </svg>
  );
}
