<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
 xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <table class="xml-table">
      <thead><tr><th>INSURANCE PROVIDER</th><th>PLAN TYPE</th><th>COVERAGE</th><th>BASE PREMIUM</th></tr></thead>
      <tbody>
        <xsl:for-each select="plans/plan">
          <tr>
            <td><xsl:value-of select="company"/></td>
            <td><xsl:value-of select="planType"/></td>
            <td>Rs. <xsl:value-of select="format-number(number(coverage), '#,##,##0')"/></td>
            <td>Rs. <xsl:value-of select="format-number(number(basePremium), '#,##0')"/></td>
          </tr>
        </xsl:for-each>
      </tbody>
    </table>
  </xsl:template>
</xsl:stylesheet>
