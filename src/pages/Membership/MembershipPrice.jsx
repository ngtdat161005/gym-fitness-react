import Box from '@mui/material/Box'

function MembershipPrice({ price }) {
  const formattedPrice = price.toLocaleString('vi-VN')
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

  return (
    <Box component="span" className="membership-price">
      <Box component="span" className="membership-sr-only">{formattedPrice} ₫</Box>
      <Box component="span" className="membership-price-digits" aria-hidden="true">
        {formattedPrice.split('').map((character, index) => {
          if (character === '.') {
            return <span key={index}>.</span>
          }

          return (
            <span className="membership-digit-window" key={index}>
              <span className="membership-digit-column"
                style={{ '--digit': Number(character), '--digit-index': index }}>
                {digits.map((digit) => <span key={digit}>{digit}</span>)}
              </span>
            </span>
          )
        })}
        <span className="membership-currency">₫</span>
      </Box>
    </Box>
  )
}

export default MembershipPrice
